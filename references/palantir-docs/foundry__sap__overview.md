<!-- source: https://www.palantir.com/docs/foundry/sap/overview/ | fetched: 2026-12-11 -->
# [](#sap)SAP

Foundry integrates with SAP through an add-on installed in your SAP system. The current [SAP-endorsed architecture ↗](https://architecture.learning.sap.com/docs/ref-arch/968090) recommends connecting Foundry to this add-on through [SAP Data Accelerator](/docs/foundry/sap/data-accelerator/).

Connecting Foundry to SAP through SAP Data Accelerator consists of three steps:

1.  [Install an Advanced Business Application Programming (ABAP) add-on](/docs/foundry/sap/install-sap/) on the SAP side.
2.  [Configure SAP Data Accelerator](/docs/foundry/sap/data-accelerator/#sap-setup).
3.  Configure a source using a [Foundry worker](/docs/foundry/data-connection/core-concepts/#foundry-worker) that matches your SAP landscape:
    *   [**SAP ERP**](/docs/foundry/available-connectors/sap-erp/): SAP ECC, S/4HANA (on-premise and Cloud Private Edition), and other ERP Central Component systems.
    *   [**SAP SLT**](/docs/foundry/available-connectors/sap-slt/): Connections through an SAP Landscape Transformation (SLT) Replication Server, including real-time streaming syncs.

For SAP Business Warehouse (BW) and existing integrations, see [SAP (Custom source)](/docs/foundry/available-connectors/sap-custom-source/).

The rest of this page describes the Connector add-on and walks through the high-level end-to-end setup flow.

The **Palantir Foundry Connector 2.0 for SAP Applications** ("Connector") is an ABAP add-on developed in partnership with [Diskover Limited ↗](https://www.diskover.net/). Learn about its [SAP integration certification and validity period](/docs/foundry/sap/faq/#certification).

The Connector securely captures data and metadata from SAP systems (S/4HANA, ECC, Business Warehouse, SLT Replication Server) and integrates them into the Foundry platform. The Connector is installed on the SAP application layer, adheres to standard SAP security policies, and uses native SAP application logic for data access.

*   **Connector installation:** The Connector is an ABAP add-on installed using SAINT (SAP Add-On Installation Tool).
    
*   **Connector exposes access over HTTPS:** The Connector runs a web service via SICF. This allows the Foundry Data Connector to request underlying ERP or BW data over HTTPS.
    
*   **Data transfer logic defined in Foundry:** The tables, objects, filters and schedules of the data transfers are defined in Foundry and executed by the Foundry Data Connection Coordinator.
    
*   **Application layer access:** Palantir Foundry will send the request to the SAP ABAP platform (formerly known as the SAP NetWeaver Application Server) independent of which database is running under SAP. There is no direct database access. All information access is from the application layer.
    
*   **SAP standard security:** Foundry will call the Connector with an SAP user secured and authorized within SAP. Therefore, all SAP standard security procedures and policies apply. There is no additional maintenance of dataflow security.
    
*   **SAP application logic access:** Tables, functions, BW InfoProviders and BEx queries are all available objects for data extraction to Foundry.
    
*   **System load and scalability:** The Connector checks data load on the system before starting extraction. If certain criteria are not met, extraction is aborted. The Connector is fully aligned with SAP scalability. The Connector may co-exist within the same application server or, optionally, run in a separate application server reserved for data processing.
    

## [](#supported-capabilities)Supported capabilities

Capability

Status

Bulk import

🟢 Generally available

Interactive exploration

🟢 Generally available

Webhooks

🟢 Generally available

Streaming import

🟡 Beta

Bulk export

🔴 Under development

### [](#supported-sap-object-types-and-systems)Supported SAP object types and systems

*   SAP Application Tables
*   SAP BW InfoProviders
*   SAP SLT
*   SAP BW BEx Queries
*   SAP ERP Extractors
*   SAP Functions/BAPIs
*   SAP Data Model
*   SAP CDS Views
*   SAP HANA Information Views

## [](#setup-guide)Setup guide

### [](#prerequisites)Prerequisites

*   SAP\_BASIS 7.4 SP5 or above (the technical component version, applicable to both SAP NetWeaver and SAP S/4HANA systems)
*   SAP\_BASIS 7.5 (no minimum SP level)

These are minimum versions. The Connector supports all higher SAP\_BASIS versions, including SAP S/4HANA releases based on SAP\_BASIS 8.x (for example, SAP\_BASIS 816).

If you plan to use [SLT via OData](/docs/foundry/sap/configure-sap-slt/#use-odp-via-odata-connector-version-234-sp34-and-above), the OData component (`PALODATA`) requires SAP\_BASIS 7.50 SP09 or above.

If your primary SAP system is running an SAP\_BASIS version lower than 7.4 SP5, see [Remote Agent installation](/docs/foundry/sap/install-sap/#remote-agent-installation) for details of how to set up a remote connection.

### [](#getting-started)Getting started

We recommend connecting to SAP Data Accelerator using a [Foundry worker](/docs/foundry/data-connection/core-concepts/#foundry-worker) with [direct connection egress policies](/docs/foundry/administration/configure-egress/#direct-connection-egress-policies). Follow these steps when your SAP Data Accelerator hub is accessible from Foundry over the Internet:

1.  Work with your SAP Basis team to choose the appropriate [add-on installation pattern](/docs/foundry/sap/architecture/) for your SAP landscape.
    
2.  [Download the Connector add-on installation packages from Foundry.](/docs/foundry/sap/download-sap-addon/)
    
3.  Ask your SAP Basis team to [install the Palantir Foundry Connector 2.0 for SAP Applications add-on](/docs/foundry/sap/install-sap/) on the relevant SAP systems.
    
4.  Request a [Palantir-issued client certificate](/docs/foundry/sap/data-accelerator/#before-you-begin) from Palantir Support.
    
5.  Complete the [SAP Data Accelerator setup](/docs/foundry/sap/data-accelerator/#sap-setup), including registering Foundry as a partner system and configuring SAP Cloud Connector.
    
6.  [Create a source in Data Connection](/docs/foundry/data-connection/set-up-source/#create-the-source-in-data-connection) using a Foundry worker. Choose the connector that matches your SAP landscape:
    
    *   [**SAP ERP**](/docs/foundry/available-connectors/sap-erp/): For connecting to SAP ECC, S/4HANA (on-premise and Cloud Private Edition), and other ERP Central Component systems.
    *   [**SAP SLT**](/docs/foundry/available-connectors/sap-slt/): For connecting through an SAP Landscape Transformation (SLT) Replication Server, including real-time streaming syncs.
    
    For SAP Business Warehouse (BW) and existing integrations, see [SAP (Custom source)](/docs/foundry/available-connectors/sap-custom-source/).
    
7.  Follow the [SAP Data Accelerator source configuration guide](/docs/foundry/sap/data-accelerator/#configure-the-foundry-source) to assign certificates, configure the Cloud Connector virtual host and port, and enable **SAP Data Accelerator**. Assign direct connection egress policies that allow HTTPS access to both the SAP Data Accelerator control plane and data plane.
    

Your backend SAP system can remain on a private network behind SAP Cloud Connector.

### [](#connections-without-sap-data-accelerator)Connections without SAP Data Accelerator

This section describes the legacy connectivity model and is provided for reference only. Use [SAP Data Accelerator](/docs/foundry/sap/data-accelerator/) for the SAP-endorsed integration architecture.

If you are not using SAP Data Accelerator, use a Data Connection agent to connect Foundry to your SAP system. Work with your SAP Basis team to choose the appropriate [add-on installation pattern](/docs/foundry/sap/architecture/), then [download](/docs/foundry/sap/download-sap-addon/) and [install the Connector add-on](/docs/foundry/sap/install-sap/). Complete the following steps:

1.  [Create an agent host](/docs/foundry/data-connection/set-up-agent/#create-agent-host) within your organizational network.
2.  [Configure network access from the agent host to Foundry](/docs/foundry/data-connection/set-up-agent/#configure-agent-network-access) and to your SAP system's HTTPS port. The SAP port is the default HTTPS port for ICM (Internet Communication Manager), a component of the SAP ABAP platform. Find the port number by running the `SMICM` transaction code in the SAP system.
3.  [Download and install the agent](/docs/foundry/data-connection/set-up-agent/#download-and-install-the-agent) through Data Connection.
4.  [Create a secure tunnel cluster and deploy an initiator](/docs/foundry/administration/secure-tunnels/#create-a-cluster-and-initiator) using the agent.
5.  Set up your SAP source using a [Foundry worker](/docs/foundry/data-connection/core-concepts/#foundry-worker). Assign [secure tunnel policies](/docs/foundry/administration/configure-egress/#secure-tunnel-egress-policies) for your SAP host and port using the cluster.

[←

PREVIOUSPalantir-provided drivers for JDBC sources

](/docs/foundry/data-integration/foundry-provided-drivers/)

[

NEXTArchitecture

→](/docs/foundry/sap/architecture/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
