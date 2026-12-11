<!-- source: https://www.palantir.com/docs/foundry/iceberg/incremental-overview/ | fetched: 2026-12-11 -->
# [](#incremental-processing-with-iceberg-tables)Incremental processing with Iceberg tables

Incremental computation is an efficient method of processing an input to generate an output. Using incremental computation allows you to process only the data that changed since the last run rather than reprocessing the whole input every time.

This page provides a conceptual overview of working with Iceberg tables incrementally. For an API guide to Python transforms, see [Incremental Python transforms](/docs/foundry/iceberg/incremental-transforms/) and the accompanying [Incremental code examples](/docs/foundry/iceberg/incremental-code-examples/). For guidance on changelogs specifically, see [Iceberg changelogs and CDC pipelines](/docs/foundry/iceberg/changelogs/).

## [](#incremental-build-support-with-iceberg)Incremental build support with Iceberg

The following table summarizes Foundry's support for incremental build computation with Iceberg:

Compute engine

Incremental support

Python transforms: Spark

✅ Append-only  
✅ Changelog

Python transforms: single-node\*

✅ Append-only  
❌ Changelog

Pipeline Builder: Spark

✅ Append-only  
❌ Changelog

Pipeline Builder: [Faster pipelines](/docs/foundry/building-pipelines/create-faster-pipeline-pb/)

❌ Append-only  
❌ Changelog

## [](#incremental-indexing-of-ontology-object-types)Incremental indexing of Ontology object types

Object types backed by a copy-on-write Iceberg table are [indexed](/docs/foundry/object-indexing/overview/) incrementally at row level. Row edits and deletions in the backing table propagate to the Ontology as object edits and deletions, so deleting a single row updates only the corresponding object rather than re-indexing the entire table.

Because Iceberg [copy-on-write](#copy-on-write-and-merge-on-read) applies row-level changes by rewriting whole data files, the amount of data read during an incremental index build scales with the size of the rewritten files rather than the number of changed rows. Changes that affect rows spread across many files are more expensive to index than the same number of changes concentrated in a few files.

Merge-on-read is not currently supported for object-backing Iceberg tables

Merge-on-read records row-level changes as delete files rather than by rewriting data files, and Iceberg changelog scans cannot currently read snapshots that contain delete files. If a merge-on-read delete or update occurs on a table backing an object type, incremental index builds will fail.  
  
Keep tables that back object types as copy-on-write, which is the Iceberg default. Foundry does not override it, so a table is copy-on-write unless you explicitly [set properties](/docs/foundry/iceberg/properties/) otherwise.

## [](#reading-and-writing-changes)Reading and writing changes

### [](#reading-changes)Reading changes

When reading an Iceberg table incrementally, Foundry retrieves the changes in a given snapshot range according to the read mode you request.

In **append-only** read mode, the default, Foundry can resolve incrementally when the snapshot range contains only appends or replaces (compactions). If an overwrite or delete snapshot is present, incremental checks fail and Foundry either falls back to a full non-incremental read or fails the job, based on your `require_incremental` setting.

In **changelog** read mode, Foundry can resolve incrementally across appends, overwrites, deletes, and replaces. This mode enables changelog-based reads, such as Iceberg's [changelog view ↗](https://iceberg.apache.org/docs/latest/spark-procedures/#create_changelog_view) for change-data-capture style pipelines.

### [](#writing-changes)Writing changes

Iceberg tables support the standard [Spark SQL write statements ↗](https://iceberg.apache.org/docs/latest/spark-writes/).

The following table summarizes the statements most relevant to writing changes incrementally:

Statement

Source you provide

Effect on the output table

**`INSERT INTO`**

Rows to add

Adds rows. Existing rows are never modified, and nothing checks whether the rows are new.

**`MERGE INTO`**

A table or query

Applies the `WHEN MATCHED` and `WHEN NOT MATCHED` clauses you write. Use it to upsert, by updating rows that match on an identifier and inserting those that do not, and to delete matched rows by adding a `THEN DELETE` clause.

**`UPDATE`**

A predicate and new values

Updates the rows matching the predicate.

**`DELETE FROM`**

A predicate

Deletes the rows matching the predicate.

You can use these open-source APIs directly when writing incrementally inside Foundry; for examples, see [Advanced Iceberg APIs](/docs/foundry/iceberg/advanced-apis/). Foundry also provides convenience wrappers for `INSERT INTO` (via append-only incremental) and `MERGE INTO` (via Foundry's `apply_changelog`). You can see more details on using the Foundry APIs in [Incremental Python transforms](/docs/foundry/iceberg/incremental-transforms/).

## [](#copy-on-write-and-merge-on-read)Copy-on-write and merge-on-read

Iceberg offers two strategies for applying row-level changes. The choice is made by the table's _producer_ but constrains its _consumers_, making it a pipeline-level decision.

Strategy

What it does

Trade-off

**Copy-on-write**  
_(Iceberg default)_

Rewrites every data file containing an affected row.

Slower writes, faster reads

**Merge-on-read**

Leaves existing data files in place and writes additional **delete files** that mark the affected rows as removed. Updates and merges also write a new data file containing the updated rows. Consumers apply the delete files at query time to reconstruct the current state of the table.

Faster writes, slower reads

Whether your table uses copy-on-write or merge-on-read is governed by the `write.delete.mode`, `write.update.mode`, and `write.merge.mode` [table properties](/docs/foundry/iceberg/properties/#set-specific-table-properties-in-transforms). If these properties are not set explicitly, your table inherits the Iceberg default of copy-on-write. These properties only take effect when a row-level change is applied. A merge-on-read table that has only ever been appended to contains no delete files and behaves like a copy-on-write table.

The below diagram illustrates the difference between copy-on-write and merge-on-read when applying a single row edit:

![A diagram illustrating copy-on-write and merge-on-read behavior.](/docs/resources/foundry/iceberg/cow-mor.png)

Merge-on-read tables benefit from regular compaction using the `Rewrite data files` [maintenance task](/docs/foundry/iceberg/maintenance-page/), which applies outstanding delete files and consolidates the results into new data files. Read amplification therefore lasts only until the next compaction.

Merge-on-read tables cannot be read as changelogs

[Iceberg changelog scans ↗](https://iceberg.apache.org/docs/latest/spark-procedures/#create_changelog_view) cannot read snapshots that contain delete files. Once a merge-on-read delete, update, or merge has been applied to a table, reading that table as a changelog fails with `Delete files are currently not supported in changelog scans`, and the table can no longer back an [incrementally indexing Ontology object type](#incremental-indexing-of-ontology-object-types).  
  
Keep tables that are read as changelogs, or that back object types, on copy-on-write.

[←

PREVIOUSPython transforms / Advanced Iceberg APIs

](/docs/foundry/iceberg/advanced-apis/)

[

NEXTIncremental Iceberg transforms

→](/docs/foundry/iceberg/incremental-transforms/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
