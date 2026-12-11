<!-- source: https://www.palantir.com/docs/foundry/workflow-lineage/overview/ | fetched: 2026-12-11 -->
# [](#workflow-lineage)Workflow Lineage

Workflow Lineage, previously known as Workflow Builder, provides an interactive workspace for understanding and managing applications and their underlying processes.

![Workflow Lineage is an interactive workspace for understanding and managing applications.](/docs/resources/foundry/workflow-lineage/workflow-lineage-overview.png)

With Workflow Lineage, you can perform the following:

*   Explore workflows to see details about objects, actions, functions, interfaces, custom widgets, applications, trained models, Palantir-provided and registered language models, and resources such as Workbench boards and Gaia Maps, including:
    
    *   API names
    *   Inputs
    *   Ontology edits
    *   Submission criteria
    *   Code snippets
*   View model lifecycle stages, such as experimental, deprecated, or sunset, directly in search results.
    
*   For a specific column in an object, view all usages downstream including dependent actions and Workshop applications.
    
*   View weekly usage metrics for Workshop applications, including total and unique views.
    
*   [View AIP Evals results](/docs/foundry/workflow-lineage/aip-usage-observability/#evaluation-results) for AIP Logic and function nodes, and visualize evaluation success rates across your workflow.
    
*   Use the color legend to view metadata about your workflow organized by category, including node types, permissions, usage metrics such as application views and last reindexed status, and organizational structure.
    
*   Use presentation mode to create and organize visual snapshots of your workflow graph.
    
*   Bulk select actions to update the actions to a specific version simultaneously.
    
*   [Bulk replace models](/docs/foundry/workflow-lineage/refactor-and-understand-workflows/#bulk-replace-models) across multiple AIP Logic functions to migrate off deprecated models or evaluate new models across a workflow.
    
*   Trace dependencies between functions and trained models, and inspect a trained model's API and live deployment from the graph.
    
*   Update submission criteria directly without creating a proposal.
    
*   Work on [global branches](/docs/foundry/global-branching/overview/) to inspect, edit, and validate workflow resources before merging changes into `main`. Learn more about [Branching in Workflow Lineage](/docs/foundry/workflow-lineage/branching-workflow-lineage/).
    
*   [Search service logs](/docs/foundry/aip-observability/log-search/) produced by a resource to investigate recurring errors or intermittent issues.
    
*   Visualize cross-ontology relationships by displaying resources from multiple ontologies on a single graph.
    

Workflow Lineage is particularly suitable for the following users:

*   Application builders that are creating, debugging or maintaining workflows. The graph of provenance, deeper property and workshop widget/variable provenance, and upgrade tooling are all helpful when making changes to or extending a workflow.
*   New builders that want to learn from existing workflows to answer the question “What parts of the Ontology are used in this workflow, and how?"
*   Users that are presenting existing workflows: The graph provides a high-level overview of the Ontological resources used which can be a helpful presentation and teaching tool when sharing workflows with others.

## [](#when-to-use-workflow-lineage)When to use Workflow Lineage

The intent of Workflow Lineage is to help understand, manage, and debug workflows. Workflows typically span a spread of ontology resources and often flow into an application. As such, Workflow Lineage is complementary to [Pipeline Builder](/docs/foundry/pipeline-builder/overview/) and [Data Lineage](/docs/foundry/data-lineage/overview/):

*   Pipeline Builder: Integrating data from raw sources into the Ontology.
*   Workflow Lineage: Management of workflows built on top of the Ontology.
*   Data Lineage: An end-to-end view of data flowing from source, to Ontology, through to workflow.

For example, to review the schedules for data flowing into an object type, right-click the object type in Workflow Lineage and open it in Data Lineage. You can also open Pipeline Builder object types in Workflow Lineage from Pipeline Builder.

[Learn how to get started with Workflow Lineage.](/docs/foundry/workflow-lineage/getting-started/)

## [](#access-control)Access control

You can control which users in your organization have access to Workflow Lineage in Control Panel. If Workflow Lineage is not yet enabled for your enrollment, contact your platform administrator to [modify application access](/docs/foundry/administration/configure-application-access/).

![Control Panel application view with All Settings tab selected.](/docs/resources/foundry/workflow-lineage/workflow-lineage-control-panel-settings.png)

On the **Application settings** tab of **Application access**, navigate to the **Ontology** section. Select **Manage** to the right of the Workflow Lineage entry.

![Control Panel application access view with Ontology section Settings tab selected.](/docs/resources/foundry/workflow-lineage/workflow-lineage-control-panel.png)

Select **Manage** to open up a window where you can configure your enrollment's preferences.

![Request application access change window in Control Panel for Workflow Lineage.](/docs/resources/foundry/workflow-lineage/workflow-lineage-control-panel-request-access.png)

[←

PREVIOUSWorkflow Builder / Core concepts

](/docs/foundry/workflow-builder/core-concepts/)

[

NEXTGetting started

→](/docs/foundry/workflow-lineage/getting-started/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
