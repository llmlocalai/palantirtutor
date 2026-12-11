<!-- source: https://www.palantir.com/docs/foundry/ontology-mcp/authentication-and-authorization/ | fetched: 2026-12-11 -->
# [](#authentication-and-authorization)Authentication and authorization

Ontology MCP (OMCP) is built on top of the OAuth 2.0 configuration of the [Developer Console application](/docs/foundry/developer-console/overview/) that exposes it. When an MCP client connects to your Ontology MCP server, it authenticates using the same OAuth 2.0 client and authorization server that handle all other requests to your application; there is no separate authentication system to configure for MCP.

The [application restrictions](/docs/foundry/developer-console/application-restrictions/), [permissions](/docs/foundry/developer-console/permissions/), and OAuth client settings you have already defined for your Developer Console application also apply to requests made through Ontology MCP. Tokens issued for MCP access are limited by the user's Foundry permissions and the scopes the client requests. For restricted applications, tokens are also limited to the resources and operations you have granted to the application.

## [](#supported-grant-types)Supported grant types

Ontology MCP supports the two OAuth 2.0 grant types that Foundry exposes for third-party applications. Choose the grant type that matches how your MCP client will act on behalf of users:

*   **[Authorization code grant](/docs/foundry/platform-security-third-party/writing-oauth2-clients/#authorization-code-grant):** Use this grant type when the MCP client should act on behalf of an end user. Each user explicitly consents to the requested scopes, and the resulting access token is scoped to that user's permissions in Foundry. This is the appropriate choice for interactive agents and editors where individual users sign in to access ontology resources.
*   **[Client credentials grant](/docs/foundry/platform-security-third-party/writing-oauth2-clients/#client-credentials-grant):** Use this grant type for non-interactive, service-to-service workflows where the MCP client acts as a service user rather than on behalf of a specific end user. The client authenticates with a client ID and client secret, so it must be a confidential client capable of safely storing the secret. This is the appropriate choice for backend services and integrations that act as a service user.

You can enable one or both grant types on the same Developer Console application, depending on the MCP clients you intend to support. Configure the redirect URLs, scopes, and client secrets for each grant type from the **OAuth & restrictions** page of your application in Developer Console.

For [Microsoft Copilot Studio](/docs/foundry/ontology-mcp/mcp-tools-and-agent-configuration/#microsoft-copilot-studio-integration), enable both **Authorization code grant** and **Client credentials grant** on the same confidential client. Copilot Studio uses the authorization code flow to act on behalf of each signed-in user.

For a full description of the OAuth 2.0 flows, endpoints, and parameters that Foundry supports, see [Writing OAuth2 clients for Foundry](/docs/foundry/platform-security-third-party/writing-oauth2-clients/).

## [](#scopes-and-restrictions)Scopes and restrictions

Requests through Ontology MCP use the authenticated user's or service user's Foundry permissions and the OAuth scopes granted to the client. The application's **Resource and operation restrictions** setting determines whether the application further limits access.

*   **Restricted** applications can access only the resources and operations allowed by both the application's restrictions and the authenticated user's Foundry permissions. Configure the resources to expose and the operations required to use them.
*   **Unrestricted** applications create a [user-scoped MCP server](/docs/foundry/ontology-mcp/getting-started/#create-a-user-scoped-mcp-server). Users can access any ontology resource their Foundry permissions allow through the available MCP tools, without administrators adding each resource to the application. Only use [unrestricted applications](/docs/foundry/developer-console/application-restrictions/#unrestricted-applications) with trusted MCP clients.

### [](#marking-restrictions)Marking restrictions

On the **OAuth & restrictions** page, select the **Restrictions & access** tab. You can set **Marking restrictions** to **Restricted** while leaving **Resource and operation restrictions** set to **Unrestricted**. Choose the [markings](/docs/foundry/security/markings/) the application can access and select **Save**.

For example, to prevent MCP clients from accessing data protected by a personally identifiable information (PII) marking, omit that marking from the application's allowed markings. This restriction applies even when the signed-in user can access the data in Foundry.

[←

PREVIOUSGetting started

](/docs/foundry/ontology-mcp/getting-started/)

[

NEXTMCP tools and agent configuration

→](/docs/foundry/ontology-mcp/mcp-tools-and-agent-configuration/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
