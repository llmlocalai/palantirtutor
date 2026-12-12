<!-- source: https://www.palantir.com/docs/foundry/sql-warehousing/worksheets/ | fetched: 2026-12-12 -->
# [](#sql-worksheets)SQL worksheets

Worksheets are the primary way to organize SQL work in [SQL Studio](/docs/foundry/sql-warehousing/sql-studio/). You can begin in a scratchpad, save a worksheet privately, or save it into a project when it is ready to share.

## [](#scratchpad)Scratchpad

The **scratchpad** is a private editor for one-off analysis. It is not saved as a Foundry resource and cannot be shared with other users.

The scratchpad does not have version history. If its contents are replaced or overwritten, they cannot be restored.

## [](#save-a-worksheet)Save a worksheet

Save SQL code as a worksheet when you want to preserve it beyond the scratchpad. You can save a worksheet in either of the following locations:

*   **Privately:** The worksheet is accessible only to you and appears in SQL Studio.
*   **In a project:** The worksheet becomes a Foundry resource in the selected project and can be shared with other users who have access to it.

You can later save a private worksheet into a project when it is ready to share.

Project worksheets can be opened from either SQL Studio or [Compass](/docs/foundry/compass/overview/). You can also save a query from the embedded [SQL console](/docs/foundry/sql-warehousing/sql-console/) as a worksheet.

## [](#save-and-restore-versions)Save and restore versions

Each manual save creates a new worksheet version. You can open the worksheet's version history to inspect an earlier version or restore it.

Between manual saves, SQL Studio automatically preserves unsaved changes so that in-progress work remains available between sessions. These changes do not create a version until you manually save the worksheet.

## [](#share-and-edit-worksheets)Share and edit worksheets

Access to a project worksheet depends on both the worksheet operations and the user's access to its project:

*   **Worksheet read** allows users to open and view a saved worksheet.
*   **Worksheet write** allows users to create, edit, and save worksheets.

For the corresponding role operations, see [SQL permissions](/docs/foundry/sql-warehousing/sql-permissions/#relevant-operations).

## [](#publish-an-ontology-sql-function)Publish an Ontology SQL function

An [Ontology SQL function](/docs/foundry/sql-warehousing/sql-functions/) must be saved as a project worksheet before it can be published. Private worksheets cannot be published as Ontology SQL functions.

## [](#add-worksheets-to-marketplace-products)Add worksheets to Marketplace products

Project worksheets can be packaged into Marketplace products and installed in other projects. For details, see [Add SQL worksheets to a Marketplace product](/docs/foundry/sql-warehousing/marketplace-sql-worksheets/).

[←

PREVIOUSSQL Studio

](/docs/foundry/sql-warehousing/sql-studio/)

[

NEXTAdd SQL worksheets to a Marketplace product

→](/docs/foundry/sql-warehousing/marketplace-sql-worksheets/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
