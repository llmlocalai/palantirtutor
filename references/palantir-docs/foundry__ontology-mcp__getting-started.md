<!-- source: https://www.palantir.com/docs/foundry/ontology-mcp/getting-started/ | fetched: 2026-12-11 -->
# [](#getting-started)Getting started

Developer Console applications have restricted resources and operations by default. Configure your [application restrictions](/docs/foundry/developer-console/application-restrictions/) to control which ontology resources are accessible through MCP.

To enable Ontology MCP (OMCP) for a restricted application:

1.  Navigate to your application in Developer Console.
2.  Select the **MCP** page on the left side menu.
3.  Toggle the button on the top right to enable MCP server for your application.
4.  Use the configuration details listed on the page based on your selected agent framework. Even if your framework of choice is not listed, the configuration is likely similar assuming your framework can act as an MCP client.

![The Ontology MCP toggle in Developer Console application settings.](/docs/resources/foundry/ontology-mcp/mcp-enabled.png)

Once enabled, your application will expose its ontology resources as MCP tools. External MCP clients can connect to your application using the connection details shown in the settings panel.

## [](#create-a-user-scoped-mcp-server)Create a user-scoped MCP server

You can use an unrestricted application to let users access all object types and action types that their Foundry permissions allow.

1.  Open a Developer Console application without an existing Ontology MCP server. To let users connect with their Foundry accounts, enable the [authorization code grant](/docs/foundry/ontology-mcp/authentication-and-authorization/#supported-grant-types).
2.  Open **OAuth & restrictions** and select **Restrictions & access**. Under **Resource and operation restrictions**, select **Unrestricted** and confirm. Switching to unrestricted removes any existing [resource and operation restrictions](/docs/foundry/developer-console/application-restrictions/#configure-application-restrictions).
3.  In **MCP Hub**, open the **Ontology MCP** tab and select **Create Ontology MCP**. Enter an **MCP name** and select your **Developer Console application**. Under **Location**, choose a project your intended users can access. Select **Create**.
4.  Connect your MCP client using the server URL on the server's **Overview** page.

Request additional OAuth scopes

Add the scopes your client needs to the OAuth scope list shown in the MCP setup instructions. For example, add `api:use-admin-read` if your client uses the Admin API to list a user's group memberships. The signed-in user must also have permission to perform the operation in Foundry. See [Request a scope at authorization time](/docs/foundry/developer-console/application-restrictions/#request-a-scope-at-authorization-time).

## [](#discover-ontology-mcp-servers-in-mcp-hub)Discover Ontology MCP servers in MCP Hub

Ontology MCP servers are discoverable through the MCP Hub application. Open **MCP Hub** and navigate to the **Ontology MCP** tab to see a list of all MCP servers configured on your enrollment. Select any row to view the full configuration details for that server. From there, you can also jump directly into the corresponding Developer Console application to add or modify resources without leaving your workflow.

![The Ontology MCP tab in MCP Hub, showing a list of MCP servers configured on the enrollment.](/docs/resources/foundry/ontology-mcp/mcp-in-mcp-hub.png)

[←

PREVIOUSSample architecture

](/docs/foundry/ontology-mcp/sample-architecture/)

[

NEXTAuthentication and authorization

→](/docs/foundry/ontology-mcp/authentication-and-authorization/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
