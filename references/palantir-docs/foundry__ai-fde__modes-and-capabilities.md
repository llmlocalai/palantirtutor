<!-- source: https://www.palantir.com/docs/foundry/ai-fde/modes-and-capabilities/ | fetched: 2026-12-11 -->
# [](#modes-and-capabilities)Modes and capabilities

AI FDE (Forward Deployed Engineer) uses modes and capabilities to accomplish tasks and provide an easy way to manage the agent's context. _Modes_ are the broad task at hand, such as data integration or ontology editing, while _capabilities_ are granular abilities that can be used across different modes.

## [](#modes)Modes

Modes tell the agent what kind of task you are working on. You can manually select a mode, or simply enter your task in the input field and allow the agent to select the mode for you. Agents can also change the mode mid-task as the task evolves. Modes focus the agent by loading the right documentation, giving the agent access to relevant tools, and tailoring how it approaches a problem. Providing agents with the right context helps ensure that they do not get distracted or use the wrong tools; an agent that writes Python transforms does not need governance or React application tools, so only relevant documentation and tools are provided.

AI FDE modes include the following:

*   **Transform data:** Create or modify pipelines to transform data (Python transforms or Pipeline Builder).
*   **Modify ontology:** Create or update object types, links, and actions.
*   **Write functions:** Create functions to execute logic on Ontology objects.
*   **Agents:** Build, publish, and use agents across the platform.
*   **Exploration:** Explore the implementation of object types, transforms, and functions.
*   **Governance:** Analyze permissions, markings, and data access.
*   **Application building:** Build OSDK React applications, custom OSDK widgets, Workshop modules, or Gotham artifacts.
*   **Machine learning:** Build and deploy machine learning models using Model Studio or pro-code repositories.
*   **Data connection:** Create or manage [Data Connection](/docs/foundry/data-connection/core-concepts/) sources, syncs, webhooks, etc.
*   **Platform Q&A:** Get answers from public Foundry documentation and custom documentation configured for your enrollment.

Some modes allow you to refine their configuration. The agent uses these choices to determine which documentation to read and which tools to invoke.

Mode

Configuration options

Transform data

Transform type, branching mode, code editing mode, ontology editing, advanced settings

Modify ontology

Select whether to include object types & links, action types, and/or interfaces; advanced settings

Write functions

Functions type (Logic, TypeScript v1, TypeScript v2, Python), functions to implement, advanced settings

Agents

Agent type, advanced settings

Exploration

Enable/disable search tools

Governance

No configuration needed

Application building

Target (Workshop, OSDK React, custom OSDK widget, Gotham artifacts)

Machine learning

[Model Studio](/docs/foundry/model-integration/model-studio/) (no-code) or pro-code development; for pro-code, can configure branching mode and preferred code editing environment

Data connection

No configuration needed

Platform Q&A

No configuration needed

![The AI FDE Mode selector above the input field with additional configuration options.](/docs/resources/foundry/ai-fde/ai-fde-mode-selector.png)

## [](#capabilities)Capabilities

Capabilities are individual abilities the agent can use across any mode. While modes determine the broad task context, capabilities are more granular. Each one maps to one or more specific tools the agent can call. Capabilities are categorized into agent capabilities and domain capabilities.

### [](#agent-capabilities)Agent capabilities

**Agent capabilities** are how the agent manages itself and communicates. This includes the following:

*   **Change mode:** Allows the agent to change the mode configuration. This can be used to change the agent's capabilities.
*   **Request clarification:** Allows the agent to request clarification from the user. The agent will ask a set of requests for missing resources, multiple choice questions, and/or free text questions.
*   **Load documentation:** Allows the agent to load individual documentation pages or a set of documentation bundles.
*   **Manage context:** Allows the agent to manage its context window by hiding or unhiding context items to stay within token limits.
*   **Manage capabilities:** Allows the agent to enable or disable capabilities based on the current task.
*   **Manage plan:** Allows the agent to launch a planning sub-agent, or create, read, and revise plan documents.
*   **Generate sub-agents:** Allows the agent to launch sub-agents to perform tasks in parallel.
*   **Manage todo list:** Allows the agent to create and update a todo list to track progress on complex tasks or a plan.
*   **Load skills:** Allows the agent to load [AIP skills](/docs/foundry/ai-fde/aip-skills/) enabled for this session into context to follow their instructions.

### [](#domain-capabilities)Domain capabilities

**Domain capabilities** are real actions that the agent can perform in Foundry, including but not limited to the following:

*   **Manage Notepad:** Allows the agent to load, update, and create Notepad documents.
*   **SQL worksheets:** Allows the agent to load, create, update, and commit SQL worksheets, and publish private SQL worksheets into folders.
*   **Contour analysis:** Allows the agent to load and create Contour analyses using the Contour DSL.
*   **Solution design:** Allows the agent to create and modify solution design diagrams.
*   **Workflow Lineage:** Allows the agent to show Workflow Lineage graphs in the conversation.
*   **Execute actions:** Allows the agent to execute actions on objects.
*   **Filesystem operations:** Allows the agent to create folders, browse folder contents, and move resources in the filesystem.
*   **Resource documentation:** Allows the agent to view and update resource-level documentation.
*   **View permissions:** Allows the model to check permissions for resources.
*   **Foundry Issues:** Allows the agent to retrieve Foundry Issues and post comments back to them. Comment posting requires explicit human approval before each comment is sent.
*   **Edit skills:** Allows the agent to inspect, create, and edit AIP skills.

Capabilities can be enabled or disabled. The agent can also turn capabilities on or off mid-task if needed, which is enabled by **Manage capabilities**.

[←

PREVIOUSNavigation

](/docs/foundry/ai-fde/navigation/)

[

NEXTAIP skills

→](/docs/foundry/ai-fde/aip-skills/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
