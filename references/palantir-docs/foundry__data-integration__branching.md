<!-- source: https://www.palantir.com/docs/foundry/data-integration/branching/ | fetched: 2026-12-12 -->
# [](#branching)Branching

Software developers typically use version control systems to coordinate work in a codebase. This enables multiple engineers to contribute to the same code safely.

Within Foundry, we think about data the way software developers think about code: you need a way to allow many people to make changes and interact with the same data without interfering with someone else's work. We took best practices from software development and applied them to writing data pipelines, harnessing a common feature of version control systems called **branching**.

At a high level, **branching** allows you to take a fork in the road and work on data in your own branch. Then, once you are happy with your changes, you can push your changes out of your branch back to the main road.

## [](#branching-workflow)Branching workflow

How to use a branching workflow to make changes to data pipeline code in Foundry:

![branching example](/docs/resources/foundry/data-integration/branching-example.png)

1.  **Create a branch**. In Foundry, the **`master` branch** refers to the primary data pipeline. When you want to work on your own changes, you create your own branch, which creates an environment for you to experiment and test out ideas without worrying about affecting the `master` branch.
2.  **Create commits**. Within your branch, you can make changes to data transformations. Changes, which include additions and removals, are called **commits**. Your commits are tracked so that there is a clear history of all the changes you have done on your branch.
3.  **Create a pull request**. Once you are done working in isolation, you will want to push your changes back to the master branch. To start this process, you create a **pull request**. A pull request signals to your team that you have made changes you would like them to review and validate for the `master` data pipeline.
4.  **Review code**. After you create a pull request, your team will have the chance to review your commits. Every organization will have a different process or team for reviewing pull requests.

Foundry branching implements an industry-standard Git-like version control paradigm. As such, the Code Repositories application was designed to have one active developer for each individual branch on a file. If other users are working on your **`personal` branch**, your changes may be overwritten. To avoid this, we strongly recommend having each person work in a separate branch.

The rest of this page describes the technical details of how branches work in Foundry. If you are interested in learning how to use branching in practice, follow the tutorial for creating a simple batch pipeline in [Pipeline Builder](/docs/foundry/building-pipelines/create-batch-pipeline-pb/) or [Code Repositories](/docs/foundry/building-pipelines/create-batch-pipeline-cr/).

## [](#branching-technical-details)Branching technical details

In Foundry, branching for data is implemented using features at two different levels: branching within an [individual dataset](#dataset-branches), and branching when [building datasets](#branches-in-builds).

## [](#dataset-branches)Dataset branches

As discussed in the page on [datasets](/docs/foundry/data-integration/datasets/), datasets have version history in the form of a series of [transactions](/docs/foundry/data-integration/datasets/#transactions). Conceptually, dataset branches are similar to branches in Git—_datasets_, _branches_, and _transactions_ are analogous to Git _repositories_, _branches_, and _commits_.

Similar to branches in Git, dataset branches are simply a pointer to the most recent transaction on that branch. As a result, a branch can be interpreted as a linear sequence of transactions ordered by commit time. When a dataset is changed on a branch by committing a transaction, the transactions and views of all other branches are unaltered. Unlike Git, there is no support for merging dataset branches.

Each dataset branch has exactly one **parent branch**, unless it is a **root branch**. In practice, most datasets in Foundry have a single root branch called `master`, and child branches are created from this single root branch.

Below are all the supported operations related to dataset branches:

*   **Creating a new branch**. A root branch can be created with no parent branch and no transactions.
*   **Creating a child branch**. A child branch can be created from another branch, or from any transaction. The new branch points to the same transaction as the parent branch. Subsequently, transactions can be started on both the parent and child branches, and their transaction pointers will move independently.
*   **Starting a new transaction on a branch**. Starts a transaction and moves the branch pointer to the new transaction.
*   **Deleting a branch**. Deletes the branch pointer, but not any of the transactions on the branch. See the note about parent branches in the guarantees below.

### [](#dataset-branch-guarantees)Dataset branch guarantees

Foundry maintains the following guarantees for dataset branches:

*   **One open transaction per branch**. Every branch can have at most one open (as in, opened and neither committed nor aborted) transaction, and this transaction is always the latest transaction on the branch. A dataset with one branch can thus have at most one open transaction. If a branch points to an open transaction, then a new branch can be created off of this branch, but no further transactions can be started until the transaction is closed.
*   **On every branch, transactions are ordered by start and commit time**. This guarantee is a consequence of the previous constraint. However, no guarantee is given regarding the temporal order of transactions on different branches.
*   **Every non-root branch has exactly one parent branch**. In case "intermediate" branches—branches with child branches—are deleted, the child branches are re-parented under the deleted branch's parent (or no parent if it was a root branch). No transactions are rearranged in this process; re-parenting merely changes the branch ancestry record.

## [](#branches-in-builds)Branches in builds

Dataset branching provides the foundational semantics for _versioning data_. Foundry combines dataset branching with Git branching to support branching over logic and data simultaneously, to enable data engineers to safely experiment with changes to data pipelines before introducing them to production.

Tying branches of logic in Git to branches of data in datasets is done through Foundry's [build](/docs/foundry/data-integration/builds/) system. Every build runs on a user-specified branch, and the jobs within the build modify datasets on that branch only. As a result, branches in builds provide a way to isolate the changes of different users from each other.

Foundry builds perform two main functions involving branches, as described below:

*   First, they [compile the build graph](#job-graph-compilation) by collecting job specifications, or JobSpecs, from appropriate branches.
*   Second, they [resolve job inputs and outputs](#input-and-output-resolution) with respect to the user-defined build branch and a sequence of _fallback branches_.

### [](#job-graph-compilation)Job graph compilation

When you author data transformations in Foundry in a branch of a [Code Repository](/docs/foundry/code-repositories/overview/), committing your code publishes JobSpecs to the appropriate branch of the build system. When a build is run on that branch, the build traverses the JobSpecs and their dependencies on your branch to determine which logic should be executed.

A build usually specifies _branch fallbacks_ that govern from which branch it retrieves JobSpecs in case no JobSpec is set on the build branch. For example, if you run a build on `develop` with a fallback chain of `develop --> master`, if there is no published JobSpec for a given output dataset, the JobSpec will be read from the `master` branch instead.

Dataset icon color provides information about JobSpecs and branching. If a dataset's icon is gray, this indicates that no JobSpec exists on the master branch. If the dataset icon is blue, a JobSpec is defined on the master branch.

### [](#input-and-output-resolution)Input and output resolution

For all datasets designated as _outputs_ by the JobSpecs in a build, a transaction is opened on the build branch. If this branch does not exist on a dataset, then it is created off the first branch in the fallback chain, or as a root branch if no fallback branch exists. Job inputs are read from the build branch if possible, but otherwise use the first existing branch in the fallback chain.

In Python transforms, you can read an input from a specific branch instead by passing `branch` to [`Input`](/docs/foundry/api-reference/transforms-python-library/api-input/#transforms.api.Input). To read the same dataset from more than one branch, add one `Input` for each branch. Outputs are still written to the build branch. In single-node transforms, reading the same dataset from more than one branch requires [transforms version](/docs/foundry/transforms-python/transforms/#version-requirements) 3.242.0 or higher.

### [](#example-building-on-branches)Example: Building on branches

This example uses a simple pipeline of three datasets, where each dataset is computed from the one before it:

Copied!

`1 2`
`Dataset A  ──(Job 1)──▶  Dataset B  ──(Job 2)──▶  Dataset C (raw input)`

Dataset A is a raw input with no transformation logic. The Code Repository contains the logic that computes B from A and C from B. All three datasets start with only a `master` branch.

1.  **Create a branch.** A data engineer creates a branch called `feature` in their Code Repository. This creates a branch in the underlying Git repository only; no dataset has a `feature` branch yet.
2.  **Change and commit code.** The data engineer modifies the logic that produces datasets B and C and commits their code. CI checks in the repository then publish Job Specs for datasets B and C on the `feature` branch.
3.  **Run a build on `feature`.** Because the `feature` branch was created from the `master` branch in the Git repository, the fallback chain for this build is `feature --> master`. The build reads the JobSpecs published in step 2, starts one job for dataset B and one for dataset C, and opens a transaction on the `feature` branch of each. The jobs run in order, because dataset C depends on dataset B:
    1.  _Job 1 (builds dataset B):_ Dataset A has no `feature` branch, so the build falls back to the `master` branch of dataset A as input. The output is written to the open transaction on the new `feature` branch of dataset B, and the transaction is committed.
    2.  _Job 2 (builds dataset C):_ Dataset B now has a `feature` branch from Job 1, so that branch is used as input without falling back. The output is written to the open transaction on the `feature` branch of dataset C, and the transaction is committed.
4.  **The build succeeds.** Because all jobs in the build succeeded, the build is successful.

The `feature` branches of datasets B and C now contain new data. Dataset A and the `master` branches of datasets B and C are unchanged.

Dataset

Input read from

Output written to

A

Not built (raw input)

Not built (raw input)

B

Dataset A on `master` (fallback)

Dataset B on `feature`

C

Dataset B on `feature`

Dataset C on `feature`

### [](#build-branch-guarantees)Build branch guarantees

Builds in Foundry provide the following guarantees for branches:

*   Build resolution only succeeds if the specified branch fallback sequence is compatible with the branch ancestries in the involved datasets.
*   A build never modifies any dataset branches other than the build branch.
*   A build never creates branches on input datasets.

[←

PREVIOUSMedia sets (unstructured data)

](/docs/foundry/data-integration/media-sets/)

[

NEXTBuilds

→](/docs/foundry/data-integration/builds/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
