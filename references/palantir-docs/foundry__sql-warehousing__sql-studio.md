<!-- source: https://www.palantir.com/docs/foundry/sql-warehousing/sql-studio/ | fetched: 2026-12-12 -->
# [](#sql-studio)SQL Studio

SQL Studio is Foundry's dedicated application for writing and running SQL queries against datasets, tables, and ontology object types. SQL Studio supports interactive analytical workflows, read and write operations on tabular data, and the authoring of [Ontology SQL functions (beta)](/docs/foundry/sql-warehousing/sql-functions/).

SQL Studio is built on Foundry's two SQL engines: [Ontology SQL](/docs/foundry/sql-warehousing/ontology-sql/) for querying ontology object types and [Furnace](/docs/foundry/sql-warehousing/furnace/) for querying tabular data, which share a common [Spark SQL dialect](/docs/foundry/sql-warehousing/sql-dialect/). For embedded SQL access in the context of a specific resource (such as a dataset or object type), see [SQL console](/docs/foundry/sql-warehousing/sql-console/).

![The SQL Studio application.](/docs/resources/foundry/sql-warehousing/sql-studio.png)

## [](#accessing-sql-studio)Accessing SQL Studio

Once enabled by a Foundry administrator, SQL Studio is accessible from:

*   The **Applications** menu.
*   The expand option in any embedded [SQL console](/docs/foundry/sql-warehousing/sql-console/).
*   Opening a SQL worksheet from the Compass browser.

To enable SQL Studio, Foundry administrators can navigate to the [**Application access** page of Control Panel](/docs/foundry/administration/configure-application-access/).

## [](#modes)Modes

SQL Studio supports two modes that determine which compute engine executes your queries and which resources you can query.

You can switch between modes from the mode selector in the resource browser toolbar. The active mode determines which resources appear in the browser and which engine executes your query.

### [](#data-mode)Data mode

In **data mode**, you can query tabular data, such as tabular [datasets](/docs/foundry/data-integration/datasets/), [Iceberg tables](/docs/foundry/data-integration/iceberg-tables/), and [virtual tables](/docs/foundry/data-integration/virtual-tables/), using the [Furnace SQL engine](/docs/foundry/sql-warehousing/furnace/).

Data mode supports both read and write operations:

*   `SELECT` queries.
*   `CREATE TABLE` operations.
*   `INSERT`, `UPDATE`, `DELETE`, and `MERGE` operations on Furnace-managed Iceberg tables.
*   [Ad hoc metadata updates](/docs/foundry/sql-warehousing/iceberg-metadata/) on Iceberg tables managed by another pipeline.

Furnace SQL outputs can retain multiple [SQL definitions](/docs/foundry/sql-warehousing/sql-definitions/), with one active definition used for scheduled and on-demand rebuilds.

### [](#object-mode)Object mode

In **object mode**, you can query ontology object types and many-to-many links using the [Ontology SQL engine](/docs/foundry/sql-warehousing/ontology-sql/). Object mode is read-only and supports `SELECT` queries against object types defined in [Ontology Manager](/docs/foundry/ontology-manager/overview/).

## [](#worksheets)Worksheets

Worksheets are the primary way to organize work in SQL Studio. You can use a scratchpad for one-off analysis, save a worksheet privately, or save it into a project to share it. Saved worksheets support version history, while unsaved changes are automatically preserved between sessions. For details, see [SQL worksheets](/docs/foundry/sql-warehousing/worksheets/).

## [](#writing-and-running-queries)Writing and running queries

SQL Studio uses Foundry's [Spark SQL dialect](/docs/foundry/sql-warehousing/sql-dialect/) for both data mode and object mode. The editor provides syntax highlighting, autocomplete for table, object type, and column names, and inline error reporting.

To run a query, select **Run** in the editor toolbar or use the keyboard shortcut. To run only part of a query, highlight the relevant SQL and run the selection.

In data mode, table identifiers are referenced by filesystem path or resource identifier (RID), wrapped in backticks:

Copied!

`1`
``SELECT * FROM `branch_name`.`/path/to/dataset`;``

In object mode, object types are referenced by their RID:

Copied!

`1`
``SELECT * FROM `ri.ontology.main.object-type.<object-type-rid>`;``

For full syntax reference, see the [SQL dialect](/docs/foundry/sql-warehousing/sql-dialect/) documentation. For mode-specific guidance, see [Furnace](/docs/foundry/sql-warehousing/furnace/) and [Ontology SQL](/docs/foundry/sql-warehousing/ontology-sql/).

## [](#ai-assisted-query-generation)AI-assisted query generation

SQL Studio includes a conversational AIP side panel that can generate, explain, and debug SQL queries. The panel is available alongside the editor and supports multi-turn interactions within a single session.

The AIP panel has access to:

*   The current contents of the editor.
*   The schemas of any datasets, tables, or object types referenced in the query.
*   Foundry's [SQL dialect](/docs/foundry/sql-warehousing/sql-dialect/), including supported functions and syntax for the active mode.

When generating SQL, the panel can either replace the editor contents with new code or append to the existing query. Each prompt and response is preserved in the session so you can iterate conversationally on the generated output.

The AIP side panel is available for users with the [AIP and core assistant features permission](/docs/foundry/aip/enable-aip-features/#aip-permissions) enabled.

## [](#previewing-and-visualizing-results)Previewing and visualizing results

After running a query, results are displayed in the results panel below the editor.

The default preview limit is 1,000 rows. Users with the [appropriate permissions](#roles-and-permissions) can configure SQL Studio to return up to 10,000 rows per query from the SQL Studio settings menu.

Results can be visualized in a table or as a chart. Both visualizations are subject to the preview limit. For example, if a query produces 100,000 matching rows, you would by default view a table or chart of only the first 1,000 rows.

![SQL Studio with a query editor and a results panel showing query results in a table.](/docs/resources/foundry/sql-warehousing/sql-studio-results-panel.png)

## [](#ontology-sql-functions)Ontology SQL functions

You can author and publish [Ontology SQL functions (Beta)](/docs/foundry/sql-warehousing/sql-functions/) from SQL Studio. Ontology SQL functions are reusable, parameterized SQL queries over ontology objects that can be published as ontology functions and called from across Foundry.

## [](#connecting-external-tools)Connecting external tools

For tabular data querying via the Furnace engine, you can also connect externally using:

*   [Arrow Flight SQL](/docs/foundry/sql-warehousing/arrow-flight-sql/), or
*   [REST API](/docs/foundry/api/v2/sql-queries-v2-resources/sql-queries/execute-sql-query/)

For object types querying via the Ontology SQL engine, you can connect externally using the [Ontology MCP server](/docs/foundry/ontology-mcp/overview/), which exposes ontology SQL to MCP-compatible clients.

## [](#roles-and-permissions)Roles and permissions

Access to SQL Studio is governed by the same SQL and download control roles that apply across Foundry. For details on the available roles and how they interact with SQL access, see [SQL permissions](/docs/foundry/sql-warehousing/sql-permissions/).

[←

PREVIOUSOverview

](/docs/foundry/sql-warehousing/overview/)

[

NEXTSQL worksheets

→](/docs/foundry/sql-warehousing/worksheets/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
