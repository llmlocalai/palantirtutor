<!-- source: https://www.palantir.com/docs/foundry/data-lifetime/overview/ | fetched: 2026-12-11 -->
# [](#data-lifetime)Data Lifetime

Data Lifetime is a service that allows you to set _lineage-aware_ retention policies on datasets in Foundry. These policies govern the deletion of [transactions](/docs/foundry/data-integration/datasets/#transactions) within a dataset on which they are applied, along with any downstream datasets.

A privacy best practice is to define retention deliberately rather than keep data by default. Data Lifetime helps organizations carry deletion decisions through derived datasets; review [privacy and civil liberties in practice](/docs/foundry/privacy-civil-liberties/pcl-in-practice/) for related lifecycle guidance.

![Data Lifetime policy view](/docs/resources/foundry/data-lifetime/policies-hl-logo.png)

![Data Lifetime deletion view](/docs/resources/foundry/data-lifetime/deletion-hl-logo.png)

Data frequently experiences duplication, integration with additional data, and storage in various formats to accommodate a range of use cases. Foundry's distinct features enable data engineers to track modifications and merges back to their origin, ensuring other users can examine the data's transformation history both upstream and downstream. The structure that governs the flow of data through a system, starting from its source and extending to its various final forms, is commonly known as "data lineage". In Foundry, data flow visualization can be achieved using our interactive [Data Lineage](/docs/foundry/data-lineage/overview/) tool. Understanding the environment associated with data integrations and transformations is an essential first step when exploring the deletion process.

Regulations may require the deletion of specific data. This can involve removing all descendants within the data lineage to support a comprehensive approach to deletion. Consult your organization's legal and privacy teams to determine which data and derived versions must be removed.

[←

PREVIOUSSensitive Data Scanner / Media set scanning

](/docs/foundry/sensitive-data-scanner/media-set-scanning/)

[

NEXTCore concepts

→](/docs/foundry/data-lifetime/core-concepts-data-lifetime/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
