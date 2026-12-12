<!-- source: https://www.palantir.com/docs/foundry/sql-warehousing/marketplace-sql-worksheets/ | fetched: 2026-12-12 -->
# [](#add-sql-worksheets-to-a-marketplace-product)Add SQL worksheets to a Marketplace product

Use [Foundry DevOps](/docs/foundry/devops/overview/) to include your [SQL worksheets](/docs/foundry/sql-warehousing/worksheets/) in [Marketplace products](/docs/foundry/devops/core-concepts/#product) for other users to install and reuse. [Learn how to create your first product.](/docs/foundry/foundry-devops/create-products/)

Packaging a worksheet also lets you package the [Ontology SQL functions](/docs/foundry/sql-warehousing/sql-functions/) published from it, since the function depends on the worksheet.

## [](#supported-features)Supported features

Worksheets that read from datasets and object types can be included in Marketplace products. When a product is installed, the worksheet is created in the installation project and its SQL is rewritten to reference the resources the installer selects.

*   **Datasets:** Each dataset the worksheet references becomes a product input.
*   **Object types:** Each object type the worksheet references becomes a product input, along with each of the object type's properties that the worksheet uses.

The following worksheets cannot be included in Marketplace products:

*   Worksheets that write to outputs, such as worksheets that create or insert into tables.
*   Worksheets that call procedures.
*   [Private worksheets](/docs/foundry/sql-warehousing/worksheets/#save-a-worksheet). Save the worksheet into a project before adding it to a product.

## [](#add-sql-worksheets-to-products)Add SQL worksheets to products

To add a worksheet to a product, first [create a product](/docs/foundry/foundry-devops/create-products/), then [add outputs](/docs/foundry/foundry-devops/create-products/#add-outputs). Choose the **Add files** option to navigate to the worksheet from within the [Compass](/docs/foundry/compass/overview/) filesystem and add it to your product. The datasets and object types the worksheet references are added to the product as inputs.

## [](#install-and-upgrade)Install and upgrade

When installing the product, map each input to a dataset or object type in your environment. Object type property inputs are mapped to properties of the selected object type.

When a new product version is published, upgrading an installation updates the installed worksheet to the new version while keeping your input mappings.

[←

PREVIOUSSQL worksheets

](/docs/foundry/sql-warehousing/worksheets/)

[

NEXTSQL console

→](/docs/foundry/sql-warehousing/sql-console/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
