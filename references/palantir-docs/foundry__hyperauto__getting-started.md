<!-- source: https://www.palantir.com/docs/foundry/hyperauto/getting-started/ | fetched: 2026-12-11 -->
# [](#getting-started-with-hyperauto-v2)Getting started with HyperAuto V2

This guide is for HyperAuto V2. To get started with HyperAuto V1, see the [HyperAuto V1 documentation](/docs/foundry/hyperauto/v1-getting-started/).

If you do not have a direct connection to a system and are working with static data, you can create a [folder-based pipeline](/docs/foundry/hyperauto/folder-based-sap/) instead of following the steps below.

Create your first HyperAuto pipeline by following these steps:

1.  Navigate to the [supported source](/docs/foundry/hyperauto/supported-sources/) you would like to sync data from. You can find a list of all sources on your Foundry instance in the [Data Connection](/docs/foundry/data-connection/overview/) app.
    
    ![Source List](/docs/resources/foundry/hyperauto/data-connection-sap-sources.png?width=750)
2.  From the source's specific overview tab, select **Create HyperAuto pipeline** to open the HyperAuto pipeline wizard.
    
    ![Create HyperAuto pipeline button on source overview page](/docs/resources/foundry/hyperauto/source-overview-pipelines-card.png?width=750)
3.  Define the name and location of the new HyperAuto Pipeline resource and any corresponding generated resources. The HyperAuto pipeline must live in the same project as the input datasets.
    
    ![Name and location tab](/docs/resources/foundry/hyperauto/hyperauto-v2-wizard-1-name-and-location.png?width=750)
4.  Select the source sub-system if appropriate (for example, the "context" for SAP sources), along with the ingestion method (either batch or streaming, see [architecture](/docs/foundry/hyperauto/architecture/) for more info).
    
    ![Source config screen in the wizard](/docs/resources/foundry/hyperauto/hyperauto-v2-wizard-2-source-config.png?width=750)
5.  In the **Input Configuration** step, choose the source tables from which you would like to process data. You can select tables individually, by category ("module"), or by workflow. You can also select tables without Data Connection syncs as inputs. If a chosen input has existing syncs, HyperAuto will default to using the most recent one. To reconfigure a selected input, hover over the **Configure input** table button. From this menu, you can either choose an alternative existing sync or create a new sync.
    
    ![Input configuration](/docs/resources/foundry/hyperauto/hyperauto-v2-wizard-3-add-add-to-cart.png?width=750)
6.  Decide the desired pipeline configuration, including the language and transformation options. For more info, see [configuration options](/docs/foundry/hyperauto/configuration-options/).
    
    ![Pipeline configuration](/docs/resources/foundry/hyperauto/hyperauto-v2-wizard-4-pipeline-config.png?width=750)
7.  Select **Create HyperAuto pipeline**. Your new HyperAuto pipeline will be created and begin processing data. You will be redirected to the pipeline's overview page where you can monitor the generation progress.
    
    ![Generating](/docs/resources/foundry/hyperauto/hyperauto-v2-overview-creating-resources.png?width=750)
8.  Once generation has succeeded, you can use the overview page to manage and monitor the pipeline and its related resources, including input syncs and datasets, and output datasets and objects.
    
    *   Select **View builder pipeline** to open the read-only builder pipeline and view the transformation logic in more detail.
    
    ![HyperAuto generated builder pipeline](/docs/resources/foundry/hyperauto/hyperauto-v2-builder-pipeline.png?width=750)
    *   The **Configuration** tab displays the input and pipeline configuration for the HyperAuto pipeline. Select **Edit** in this tab to make a new [proposal](/docs/foundry/hyperauto/proposals/) and update the configuration.
        
        ![HyperAuto pipeline](/docs/resources/foundry/hyperauto/hyperauto-v2-overview-pipeline-config.png?width=750)

[←

PREVIOUSSupported sources

](/docs/foundry/hyperauto/supported-sources/)

[

NEXTMaking edits via proposals

→](/docs/foundry/hyperauto/proposals/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
