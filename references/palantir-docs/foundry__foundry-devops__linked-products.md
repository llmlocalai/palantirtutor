<!-- source: https://www.palantir.com/docs/foundry/foundry-devops/linked-products/ | fetched: 2026-12-11 -->
# [](#linked-products)Linked products

You can modularize a complete workflow into a set of linked products in a Marketplace store. This allows smaller products to be iterated upon and upgraded in isolation.

Using linked products allows you to ensure:

*   Automatic mapping between one product’s content and another product’s inputs
*   Semantically versioned dependencies between products
*   Less duplicate content upon installation, as overlapping content in multiple products can be separated into one upstream product for consumption downstream

For example, if your workflow contains data-cleaning pipelines and object types backed by the clean data, then the pipelines and object types may be packaged into separate products. A connection between the pipeline and Ontology products enables their simultaneous installation, automatically mapping the clean datasets content from the pipeline product to the required inputs of the Ontology product.

For installation guidance, see [Install a product > Linked products](/docs/foundry/marketplace/install-product/#linked-products).

## [](#linked-products-sources)Linked products sources

There are several different sources from which DevOps generates linked products:

*   **Same-store linked products:** DevOps automatically detects and links products within the same store based on shared source entities. See [Packaging linked products](#packaging-linked-products).
*   **Cross-store linked products:** DevOps links products across multiple stores using configured store links, which are useful for shared upstream products consumed by other Marketplace stores. See [Cross-store linked products](#cross-store-linked-products).
*   **Installation-based linked products:** DevOps automatically detects and links products based on existing installations on the enrollment that share the same source entities. See [Installation-based linked products](#installation-based-linked-products).
*   **Manually linked products:** During packaging, a user can manually create a link between the pending product and an upstream product. See [Defining manually linked products](#defining-manually-linked-products).

## [](#packaging-linked-products)Packaging linked products

DevOps inspects the source entities that are packaged to determine the links between products. By default, DevOps looks for linked products within the same store, but you can also configure [cross-store linked products](#cross-store-linked-products) to link products across multiple stores. In the following notional example, there is a data pipeline which outputs a dataset and an object type which is backed by the dataset.

![A diagram of connected resources.](/docs/resources/foundry/foundry-devops/linked-products-example-resources.png)

The pipeline and object type can be packaged as individual products, and DevOps will ensure that the output dataset of the Pipeline product meets the dataset input requirements of the Ontology product. This link is derived from the source entities.

For example, suppose your product contains a Workshop application that depends on the `Airplane` object type. DevOps will only automatically link products that contain the exact same `Airplane` object type as content.

![Two linked products.](/docs/resources/foundry/foundry-devops/linked-products-example-products.png)

DevOps creates the product links when the downstream product is packaged. This is demonstrated in the image above with the Ontology product. In other words, DevOps looks for products which have content fulfilling inputs of the product draft being published. By default, only products in the same store are considered, but [cross-store linked products](#cross-store-linked-products) can extend this to include products from linked stores. If the upstream product is repackaged to produce new outputs and these outputs can be consumed by the downstream product, then the downstream product must also be repackaged to regenerate the link to ensure an up-to-date workflow.

While packaging a product, you can see which other products can provide inputs to the packaging draft. You can open each linked product to see the mapping between the two products.

![Linked products in DevOps.](/docs/resources/foundry/foundry-devops/linked-products-packaging-preview.png)

You can also use the **Group by linked products** option in the **Inputs** panel to preview the inputs provided by each of the upstream linked products.

![Grouping by linked products in Resources overview.](/docs/resources/foundry/foundry-devops/linked-products-inputs-preview.png)

### [](#defining-manually-linked-products)Defining manually linked products

DevOps will automatically create links to upstream products when an upstream product's outputs are the exact resources required as an input by a pending product. If another product provides compatible outputs that reference different resources, you can manually map those outputs to your product's inputs. This provides the same [installation experience](/docs/foundry/marketplace/install-product/#linked-products) as automatically linked products.

Overriding automatically generated links

Defining a manually linked product for an upstream that already has an automatically generated link will override that generated link. Note that unlike automatically generated links, manually linked products do _not_ update their mapping dynamically as your product definitions evolve across versions. This means the DevOps user is responsible for adding or removing outputs from the mapping as products evolve.

To define a manual link, navigate to the **Linked products** page of the draft whose inputs you want to fulfill. Then select **Add manual link**.

![The Add manual link button on the Linked products page in DevOps.](/docs/resources/foundry/foundry-devops/linked-products-manual-entrypoint.png)

In the dialog, first select the upstream product that you would like to fulfill your draft's inputs. Then map each draft input to an upstream output from that product. In the example below, our **Supply Chain Resilience** product was developed using a notional dataset. When we deploy the use case, we want to use the output dataset from **Restock Ingest Pipeline**.

![Linked products in DevOps.](/docs/resources/foundry/foundry-devops/linked-products-manual-mapped-dataset.png)

After configuring the output-to-input mapping, select **Save**. If the mapping is valid, it will save and the new linked product will appear.

If the resources you are trying to map are incompatible, a validation error will appear at the top of the input mapping dialog with **Error details** about the specific incompatibility that needs to be resolved. In this example, the functions do not accept the same arguments, so the output cannot be mapped to the input.

![The input mapping dialog in DevOps displays a validation error.](/docs/resources/foundry/foundry-devops/linked-products-manual-validation-error.png)

### [](#breaking-changes)Breaking changes

A breaking change to a product is one which would cause dependent workflows of the product’s content to no longer function correctly. For example, a breaking change may be the removal of content or a type change of a dataset column. This means that any dependent workflows need to be adjusted to account for these new changes.

When breaking changes are present, _major version increments_ (such as `2.0.0` to `3.0.0`) are recommended to inform installers that there are backwards-incompatible changes in a product’s content. To ensure that downstream products can continue to use the published product as a linked product, packagers will likely need to account for the breaking changes by updating the downstream products. For example, updates may be needed to ensure that a modified dataset column type is being correctly consumed, or to remove inputs that are no longer provided.

Major version increments make the published version of a product incompatible with any existing downstream linked products. To reinstate linked product compatibility, **all downstream linked products** must be repackaged.

If a minor version increment is selected when there are breaking changes, installers will be able to select the linked product, but will likely run into errors on install.

The safest procedure to follow is to repackage any downstream products of a recently published product, so that all linked product mappings are regenerated.

## [](#splitting-up-a-product)Splitting up a product

Often, large products contain distinct stages of a workflow (for example, data-cleaning and application). Such a product can be split into smaller products, to allow more rapid iteration and releases of each part.

By separating some of the large product's content into another product, you can install both products together using the automatic mapping between them. However, this can lead to duplicate resources in existing installations.

Installing the newly created product will create new resources, instead of reusing the installed resources of the original, larger product.

## [](#best-practices-for-product-linkage)Best practices for product linkage

The following are some tips to consider when linking products, to ensure that your product remains serviceable:

*   Package products from upstream to downstream. This ensures the generated product links are most up-to-date.
*   Indicate breaking product changes with a major version increment.
    *   Repackage downstream product consumers to regenerate the product link.

## [](#cross-store-linked-products)Cross-store linked products

By default, linked products are only generated between products within the same store. However, you can configure store links to enable linked products across multiple stores. This is useful when you have shared upstream products (such as common data pipelines or ontology definitions) that are consumed by products in other stores.

### [](#how-store-links-work)How store links work

Store links are **one-way** connections that allow downstream products in your store to link to upstream products in another store. When you link to another store, DevOps will consider products from that store as potential upstream dependencies when packaging products in your store.

### [](#configuring-store-links)Configuring store links

To configure store links, navigate to the **Store settings** for the store that should receive linked products from another store. This requires the `marketplace:link-to-local-marketplace` operation on the target store, which is granted to store viewers by default.

![Store links settings.](/docs/resources/foundry/foundry-devops/store-links-settings.png)

## [](#installation-based-linked-products)Installation-based linked products

By default, linked products are generated when the source entities of one product's outputs directly reference the same resource as another product's inputs. Installation-based linked products extend this behavior by detecting cases where an existing upstream installation on the enrollment has output resources that reference the same input resources of a downstream product.

This is useful when builders create products based on resources that were installed from an upstream product, rather than building directly against the original source entities. In these cases, the downstream product's inputs reference installed resources rather than the upstream product's packaged content. DevOps detects that the installed resources originate from an upstream product and generates the linked product relationship automatically.

![Automatically generated installation-based linked products shown during packaging in DevOps.](/docs/resources/foundry/foundry-devops/installation-based-linked-products.png)

[←

PREVIOUSCreate a product

](/docs/foundry/foundry-devops/create-products/)

[

NEXTPackage multiple products

→](/docs/foundry/foundry-devops/package-multiple-products/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
