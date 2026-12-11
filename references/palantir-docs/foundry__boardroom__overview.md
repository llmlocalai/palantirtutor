<!-- source: https://www.palantir.com/docs/foundry/boardroom/overview/ | fetched: 2026-12-11 -->
# [](#boardroom)Boardroom

Beta

Boardroom is in the [beta](/docs/foundry/platform-overview/development-life-cycle/) phase of development and may not be available on your enrollment. Functionality may change during active development.

Palantir's Boardroom application coordinates teams of AI agents to help you complete work across Foundry and/or Gotham. Each boardroom instance is a place where you can collaborate over text or voice with a "director" agent and configurable subject matter expert agents. A boardroom agent team can search and query your Ontology, execute code, analyze data, create visualizations, and produce creations such as documents and presentations.

You can customize each agent's instructions, model, tools, and context. Agent memories and reusable skills help the team retain useful knowledge across workflows. Boardroom agent team sessions and generated creations are stored in the Ontology to create a compounding data asset.

## [](#aviation-engineering-example)Aviation engineering example

An aviation engineering boardroom can bring together subject matter experts in manufacturing, engineering design, quality, supply chain, and individual aircraft parts or subsystems. To configure a boardroom, you can give each agent instructions, Ontology context, and tools relevant to its area of expertise.

For example, you might ask your team of aviation engineering agents - in an interactive real-time voice conversation - to investigate how a component design change could affect production. The design agent can assess the change, the manufacturing agent can review production constraints, the quality agent can identify inspection needs, and the supply chain agent can evaluate parts availability. A component specialist can contribute detailed knowledge of the affected part, and the director agent can synthesize their findings into a recommendation for action.

![The Aviation Engineering Team boardroom homepage shows recent sessions, collaboration modes, and creation workflows.](/docs/resources/foundry/boardroom/boardroom-aviation-engineering-overview.png)

## [](#boardroom-modes)Boardroom modes

Use Boardroom to collaborate with agents and accomplish work together:

*   [Chat](/docs/foundry/boardroom/modes/#chat): Work with the agent team in an interactive conversation, analyze Ontology data, run code, and generate downloadable creations.
*   [Meetings](/docs/foundry/boardroom/modes/#meetings): Record a meeting and task agents from speech in real time.
*   [Documents](/docs/foundry/boardroom/modes/#documents): Coordinate research, drafting, and review to produce editable documents with citations.
*   [Slide decks](/docs/foundry/boardroom/modes/#slide-decks): Create presentations grounded in Ontology data, using a saved template or an uploaded PPTX file.
*   [Plans](/docs/foundry/boardroom/modes/#plans): You can generate optimized plans by tasking a team of agents to investigate a situation and create a course of action, then iteratively improving these plans with feedback and critiques from another team of agents.

Use [agent configuration](/docs/foundry/boardroom/configure-a-boardroom/) to set shared context and tools, then customize individual agents and their delegation responsibilities. Add [skills and templates](/docs/foundry/boardroom/skills-and-templates/) to reuse workflow instructions and formats for creations across tasks.

## [](#requirements)Requirements

Before you use Boardroom:

*   [Install](/docs/foundry/marketplace/foundry-products/#install-foundry-products) the Mindkit ontology Foundry product in your primary Ontology. Contact Palantir Support if you need help with the installation.
*   [Enable AIP](/docs/foundry/aip/enable-aip-features/) and ensure that you can access Boardroom.

To get started, [create a boardroom](/docs/foundry/boardroom/create-a-boardroom/) and choose a [mode](/docs/foundry/boardroom/modes/) for your workflow.

## [](#data-storage-and-security)Data storage and security

Boardroom stores its data in the Ontology, where object security policies control access to boardrooms and their related objects. You can use these objects in your own applications. Learn more about [data storage and security](/docs/foundry/boardroom/configure-a-boardroom/#data-storage-and-security) before configuring access for your team.

## [](#embed-a-boardroom)Embed a boardroom

You can embed a boardroom in another Foundry application, such as a Workshop module, by using an [iframe widget](/docs/foundry/workshop-widgets/iframe/). By default, the embedded boardroom includes its own sidebar, and the **Back** button in the sidebar returns users to the Boardroom homepage. To keep users in your application's workflow, add one of the following URL parameters to the boardroom URL:

*   `hideSidebar=true`: Hides the boardroom sidebar, including the **Back** button and the navigation between modes. You may also want `embedded=true` to hide the Foundry sidebar.
*   `embedded-chat-only=true`: In chat mode, adding this URL parameter will remove the boardroom sidebar and header.

[←

PREVIOUSAIP Analyst / Admin configuration

](/docs/foundry/aip-analyst/admin-configuration/)

[

NEXTCreate a boardroom

→](/docs/foundry/boardroom/create-a-boardroom/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
