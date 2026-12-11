<!-- source: https://www.palantir.com/docs/foundry/hyperauto/v1-getting-started/ | fetched: 2026-12-11 -->
# [](#getting-started-with-hyperauto-v1)Getting started with HyperAuto V1

Sunset

HyperAuto V1 is in the [sunset](/docs/foundry/platform-overview/development-life-cycle/) phase of development and will be deprecated at a future date. Full support remains available. The creation of new V1 pipelines is discouraged, and users should migrate from HyperAuto V1 to V2 as detailed in the [migration documentation](/docs/foundry/hyperauto/v1-to-v2-differences/#migrating-existing-hyperauto-v1-pipelines-to-hyperauto-v2).

This guide is for HyperAuto V1. If you are using HyperAuto V2, see [Getting started with HyperAuto V2](/docs/foundry/hyperauto/getting-started/) instead.

The following steps guide the creation of an SDDI instance:

1.  Open SDDI Cockpit either from the [sidebar](/docs/foundry/getting-started/orientation-and-nav/#workspace-navigation-sidebar), or at `[foundryinstance URL]/workspace/sddi-app` and select **Create new instance**.
    
    ![Initial Set Up Create New Instance](/docs/resources/foundry/hyperauto/v1-sddi-initial-set-up.png?width=400)
2.  Follow the on-screen instructions to select the appropriate source type.
    
3.  Input your preferred repository name and select the desired repository location as well as the pipeline output folder location. For the pipeline output folder, HyperAuto provides a suggested location.
    
    ![Initial set up of new repository for non-SAP sources](/docs/resources/foundry/hyperauto/v1-sddi-initial-set-up-new-repo-for-non-sap-sources.png?width=500)
4.  Configure a Data Connection Source on which you would like to apply HyperAuto. This source should have the same source type that you selected in Step 2. Identify a folder location for raw data and metadata respectively. These folders will subsequently house raw and metadata datasets that are synced from the source.
    
    ![Initial Set Up Source Configuration for Non-SAP Sources](/docs/resources/foundry/hyperauto/v1-sddi-initial-set-up-source-configuration-for-non-sap-sources.png?width=500)
5.  Sync database metadata tables in the Sync Data step. This will sync the relevant metadata tables from your source system and add them to the designated automatic pipeline generator repository for pipeline generation in the background.
    
    ![Metadata ingestion](/docs/resources/foundry/hyperauto/v1-sddi-metadata-ingestion.png?width=500)

Your SDDI instance should now be functional and ready to clean tables from your source. To learn more about configuring and executing your SDDI flow, navigate to [Cockpit](/docs/foundry/hyperauto/v1-cockpit/).

[←

PREVIOUSOverview

](/docs/foundry/hyperauto/v1-overview/)

[

NEXTSource exploration

→](/docs/foundry/hyperauto/v1-source-exploration/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
