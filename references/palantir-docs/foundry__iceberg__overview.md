<!-- source: https://www.palantir.com/docs/foundry/iceberg/overview/ | fetched: 2026-12-11 -->
# [](#iceberg-tables-in-foundry)Iceberg tables in Foundry

[Apache Iceberg ↗](https://iceberg.apache.org/) is a widely adopted open-source specification and table format, available in Foundry as an alternative resource type for representing tabular data. This section explains what Iceberg tables are, how Foundry implements them, and how to build with them.

## [](#what-is-iceberg)What is Iceberg?

Apache Iceberg provides an open table format that has gained significant traction in the data and analytics community, due to benefits around scalability, performance, and broad ecosystem support. In particular, the wide adoption of the Iceberg format and catalog specifications enables a broad array of integrations and interoperability across modern data ecosystems.

The Apache Iceberg project includes the [Apache Iceberg specification ↗](https://iceberg.apache.org/spec/), as well as an ecosystem of engine connectors that support the Iceberg specification, such as [Spark ↗](https://iceberg.apache.org/docs/nightly/spark-getting-started/) and [Flink ↗](https://iceberg.apache.org/docs/nightly/flink/).

Beyond the core project, a growing ecosystem of connectors and engines supports the format. [PyIceberg ↗](https://py.iceberg.apache.org/) provides a gateway into the Python ecosystem, and engines like [Trino ↗](https://trino.io/docs/current/connector/iceberg.html) and [PrestoDB ↗](https://prestodb.io/docs/current/connector/iceberg.html) offer native support. Third-party platforms such as [Databricks ↗](https://docs.databricks.com/aws/en/iceberg/) and [Snowflake ↗](https://docs.snowflake.com/en/user-guide/tables-iceberg) provide offerings built on top of it.

## [](#foundry-iceberg-rest-catalog)Foundry Iceberg REST catalog

Apache Iceberg defines an [Iceberg REST Catalog ↗](https://editor-next.swagger.io/?url=https://raw.githubusercontent.com/apache/iceberg/main/open-api/rest-catalog-open-api.yaml) specification, which outlines a set of endpoints and behaviors that a service must implement to function as an Iceberg REST catalog. By adhering to this specification, the service becomes compatible with a growing number of compute engines that support the Iceberg REST Catalog.

Foundry natively implements this Iceberg REST Catalog specification, which enables third parties to integrate with Foundry's Iceberg catalog to read and write Foundry Iceberg tables. Foundry also supports connectivity to third-party Iceberg REST catalogs such as [Databricks Unity Catalog ↗](https://www.databricks.com/product/unity-catalog). See [Virtual tables: Iceberg catalogs](/docs/foundry/data-integration/virtual-tables/#iceberg-catalogs) for supported third-party catalogs.

Foundry exposes Iceberg catalog metadata explicitly as a JSON file in the dataset application under the **Details** tab, as shown in the screenshot below:

![The Iceberg catalog metadata JSON file displayed in the dataset application.](/docs/resources/foundry/iceberg/iceberg-table-metadata.png)

## [](#managed-vs-virtual-iceberg-tables)Managed vs. virtual Iceberg tables

Foundry offers Iceberg in two forms:

*   **Managed Iceberg tables** are administered by Foundry's own Iceberg catalog, and can be stored either in Foundry's managed storage bucket or in a customer-provided "bring your own" bucket.
*   **Virtual Iceberg tables** are [virtual tables](/docs/foundry/data-integration/virtual-tables/) backed by external storage and managed by an external catalog such as Glue, Horizon, Polaris, or Unity.

[Learn more about Iceberg storage options.](/docs/foundry/iceberg/storage/)

## [](#when-to-consider-iceberg-tables)When to consider Iceberg tables

Iceberg tables offer a number of unique benefits, including:

*   Optimized table layout via native maintenance procedures, including data compaction
*   Row edits such as `DELETE`, `UPDATE`, and `MERGE INTO` operations
*   Changelog-based incremental processing
*   Interoperability with an ecosystem of external engines and tools

Not all [Foundry dataset](/docs/foundry/data-integration/datasets/) functionality is currently supported with Iceberg tables. See [Iceberg tables vs. Foundry datasets](/docs/foundry/iceberg/iceberg-vs-datasets/) for more detail on Iceberg support in Foundry and the differences versus catalog datasets.

## [](#getting-started)Getting started

**Configure storage and encryption.** Before creating Iceberg tables, an administrator establishes where table data is stored and how it is encrypted. Start with the [storage architecture overview](/docs/foundry/iceberg/storage/) to choose between Foundry-managed storage and bring-your-own-bucket, then [configure Iceberg settings in Control Panel](/docs/foundry/iceberg/iceberg-settings/) to enable Iceberg and set enrollment-wide defaults or per-project overrides. If you are supplying your own bucket, follow the [bring-your-own-bucket setup guide](/docs/foundry/iceberg/iceberg-byob/).

**Build pipelines.** Foundry's `transforms-tables` library reads and writes Iceberg tables from Python transforms. The [Python transforms](/docs/foundry/iceberg/python-transform-basics/) page provides an introduction to writing transforms with Iceberg. To process only what changed between runs rather than rewriting a table each build, consider using [changelogs and CDC](/docs/foundry/iceberg/changelogs/). You can also read and write Iceberg tables using Foundry's [Pipeline Builder](/docs/foundry/pipeline-builder/overview/) application.

**Ingest and maintain data.** You can sync data into Iceberg tables directly from external systems with [Data Connection syncs](/docs/foundry/iceberg/syncs/). Over time, tables may accumulate small files or a larger number of historical snapshots. You can schedule [maintenance tasks](/docs/foundry/iceberg/maintenance-page/) such as compaction, snapshot expiration, and orphan file cleanup to optimize your tables.

**Understand catalog behavior.** Foundry extends standard Iceberg with certain notable Foundry catalog features. [Transactions](/docs/foundry/iceberg/transactions/) explains Foundry's all-or-nothing update semantics and maps Iceberg snapshot types to Foundry transaction types. [Branching](/docs/foundry/iceberg/branching/) covers how Foundry builds provide branch isolation for schema, sort order, and partition-spec changes. [Properties](/docs/foundry/iceberg/properties/) documents Foundry-specific table properties and defaults.

**Connect external clients.** Because Foundry implements the Iceberg REST Catalog specification, engines outside Foundry can query your tables. Any external client needs two things: [authentication](/docs/foundry/iceberg/authentication/) using either an API token or OAuth2, and [network access](/docs/foundry/iceberg/external-client-ingress/) to both the REST catalog endpoint and the underlying storage bucket. For worked examples, see [connecting a local Jupyter® notebook](/docs/foundry/iceberg/local-jupyter/) and [connecting Foundry's Iceberg catalog to Snowflake](/docs/foundry/iceberg/snowflake-iceberg-integration/).

[←

PREVIOUSMaintaining pipelines / Recommended support processes

](/docs/foundry/maintaining-pipelines/support-processes/)

[

NEXTIceberg tables & Foundry datasets

→](/docs/foundry/iceberg/iceberg-vs-datasets/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
