<!-- source: https://www.palantir.com/docs/foundry/pilot/overview/ | fetched: 2026-12-11 -->
# [](#pilot)Pilot

Pilot is an AI-powered application builder in Foundry that creates frontends from natural language prompts. You can describe what you want to build, and Pilot automatically generates the [ontology](/docs/foundry/ontology/overview/) entities, frontend code, and seed data. Pilot builds two kinds of frontends, both using the [OSDK](/docs/foundry/ontology-sdk/overview/) and React:

*   **Applications:** Standalone, production-grade applications deployed through [Developer Console](/docs/foundry/developer-console/overview/) and hosted at a subdomain.
*   **Custom widgets:** Sandboxed [custom widgets](/docs/foundry/custom-widgets/overview/) that publish to the Widget Registry and embed inside a Workshop application.

## [](#key-capabilities)Key capabilities

Pilot manages the full application lifecycle with specialized AI agents that can perform the following operations:

*   **Ontology generation:** Pilot analyzes your prompt, searches for existing entities to reuse, and, when permitted, creates the object types, action types, link types, properties, and relationships that your application needs.
*   **Frontend generation:** An application building agent implements a React application using OSDK hooks, with a live preview inside the Pilot workspace.
*   **Seed data generation:** Pilot generates sample data in an isolated container. Where enabled, a separate production-data viewer can analyze real data; its analysis requires review before sharing with application-building agents. See [Work with data](/docs/foundry/pilot/work-with-data/).
*   **Guided deployment:** A step-by-step deployment panel walks you through ontology promotion, Developer Console configuration, CI checks, and release — or, for a custom widget, publishing to the Widget Registry.
*   **Multiple AI models:** Choose from Claude, GPT, or Gemini model families depending on your enrollment configuration.
*   **Context attachments:** Provide existing ontology entities, documents, or images to guide how Pilot builds your application.

## [](#how-pilot-works)How Pilot works

Pilot follows an end-to-end workflow from prompt to production.

1.  **Prompt-driven build:** Describe the application you want to build. Using your description, Pilot creates an isolated container and generates the necessary ontology, design, code, and seed data required to build your application.
2.  **Ontology alignment:** Pilot generates or reuses object types and actions. Those ontology entities are promoted to the main ontology through [Global Branching](/docs/foundry/global-branching/overview/) and proposals.
3.  **Developer Console configuration:** Pilot creates a Developer Console application tied to your project, requests a subdomain, and sets application restrictions to include the required ontology entities.
4.  **CI and deployment:** Pilot generates deployment files and CI configuration. CI checks run and must pass before you can tag and release a version.
5.  **Hosted production application:** The application is served at the registered subdomain. Users authorize through OAuth and can immediately use the application with real data.

The steps above describe building and deploying an application. When you build a **custom widget**, the build process is the same. Deployment, however, publishes a versioned widget set to the Widget Registry and embeds it in a Workshop application instead of hosting it at a subdomain. See [Build a custom widget](/docs/foundry/pilot/build-a-widget/) and [Deploy a custom widget](/docs/foundry/pilot/deploy-a-widget/).

![The Pilot workspace showing a generated application in the Preview tab.](/docs/resources/foundry/pilot/pilot-workspace-layout.png)

## [](#prerequisites)Prerequisites

Ensure that you meet the criteria below to use Pilot:

*   You are on a Foundry enrollment with Pilot enabled.
*   You have existing ontology entities or a project with ontology write permissions.
*   You have permission to create repositories in the project, typically granted by the `Editor` role. Deployment also requires the relevant Ontology, application, and domain permissions; see [Deploy an application](/docs/foundry/pilot/deploy-an-application/).

## [](#next-steps)Next steps

*   **[Getting started](/docs/foundry/pilot/getting-started/):** Open Pilot, create your first application, and explore the workspace.
*   **[Build an application](/docs/foundry/pilot/build-an-application/):** Walk through the build lifecycle, from ontology generation to seed data.
*   **[Build a custom widget](/docs/foundry/pilot/build-a-widget/):** Build a sandboxed widget that embeds in a Workshop application.
*   **[Deploy an application](/docs/foundry/pilot/deploy-an-application/):** Promote ontology entities, configure Developer Console, run CI checks, and release to production.
*   **[Deploy a custom widget](/docs/foundry/pilot/deploy-a-widget/):** Publish your widget to the Widget Registry and embed it in Workshop.
*   **[Build a to-do application or widget](/docs/foundry/pilot/tutorial-todo-application/):** Follow an example from the welcome screen through deployment.
*   **[Branches, changes, and proposals](/docs/foundry/pilot/branches-and-proposals/):** Develop and review changes on code branches.

[←

PREVIOUSCustom widgets / Troubleshooting

](/docs/foundry/custom-widgets/troubleshooting/)

[

NEXTGetting started

→](/docs/foundry/pilot/getting-started/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
