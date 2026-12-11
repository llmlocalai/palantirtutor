<!-- source: https://www.palantir.com/docs/foundry/object-indexing/overview/ | fetched: 2026-12-11 -->
# [](#indexing)Indexing

In the Ontology, **indexing** is the process of making tabular or other forms of data in Foundry datasources available for faster data retrieval operations through specialized databases.

This section of documentation describes the indexing process for Object Storage v2, in which indexing is overseen by the Object Data Funnel service ("Funnel"). The Funnel service is responsible for orchestrating Funnel pipelines that create and modify object instances in the Ontology and ensure up-to-date data and metadata.

There are two main types of funnel pipelines, **funnel batch pipelines** and **funnel streaming pipelines**, which allow users to adopt one or the other indexing mechanism depending on their datasource landscape, latency and workflow requirements, and cost considerations.

[Learn more about Funnel batch pipelines.](/docs/foundry/object-indexing/funnel-batch-pipelines/)

[Learn more about Funnel streaming pipelines.](/docs/foundry/object-indexing/funnel-streaming-pipelines/)

For low-latency writes and edits into the Ontology, you can also use [direct datasources](/docs/foundry/object-indexing/direct-datasources/).

For information about Object Storage v1 (Phonograph) indexing, review the [legacy documentation](/docs/foundry/object-databases/object-storage-v1/).

[←

PREVIOUSObject permissioning / Object security policies

](/docs/foundry/object-permissioning/object-security-policies/)

[

NEXTFunnel batch pipelines

→](/docs/foundry/object-indexing/funnel-batch-pipelines/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
