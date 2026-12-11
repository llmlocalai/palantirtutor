<!-- source: https://www.palantir.com/docs/foundry/palantir-mcp/getting-started/ | fetched: 2026-12-11 -->
# [](#getting-started)Getting started

Use the following section below to explore useful tips and best practices to get started with Palantir MCP.

## [](#ask-for-coding-help)Ask for coding help

If you need coding assistance, the Palantir MCP can help by searching the Palantir documentation or getting context about your current repository.

In a TypeScript OSDK repository:

Copied!

`1`
`What ontology objects do I have in my OSDK?`

In a Python transforms repository:

Copied!

`1`
`Can you rewrite this Python transform to use lightweight?`

## [](#analyze-a-dataset)Analyze a dataset

If you are working in a Python transforms repository, it is often necessary to understand the contents of a dataset. You can prompt the model to analyze datasets for you by providing a dataset RID.

Replace the in the prompt below with a dataset RID or URL to the dataset, or reference an existing transform code file (commonly using the `@` shortcut).

Copied!

`1`
`Can you find an appropriate primary key in this dataset: <RID>?`

## [](#create-an-ontology-object-with-notional-data)Create an Ontology object with notional data

If you are working on a TypeScript OSDK application, it is common to reference data that may not yet be in the ontology. Instead of breaking focus on your current task, you can ask the MCP to create notional data for you and continue working on your application.

Copied!

`1 2 3 4 5`
`I'm working on this OSDK application and need to reference some user data that I don't have in my OSDK yet. Can you create a new notional user dataset, create a new User Ontology object, and then create a pull request for me?  The user dataset should have the columns: user_id, name, email`

## [](#ask-what-tools-are-available)Ask what tools are available

To learn about Palantir MCP capabilities that can be useful for your workflows, you can ask the following:

Copied!

`1 2`
`What tools does the Palantir MCP (Model Context Protocol) provide? When should they be used?`

![Ask the agent what tools are available in Palantir MCP.](/docs/resources/foundry/palantir-mcp/palantir-mcp-tools-ask.png)

[Tool search](/docs/foundry/palantir-mcp/tool-search/) is enabled by default, so your agent initially sees `search_tools` with guidance on available capabilities. To discover tools for a task, give your agent a specific request, such as `Find tools to inspect a dataset schema and run a SQL query`. The [available tools](/docs/foundry/palantir-mcp/available-tools/) page lists the full catalog.

[←

PREVIOUSInstallation

](/docs/foundry/palantir-mcp/installation/)

[

NEXTExample MCP workflows

→](/docs/foundry/palantir-mcp/example-mcp-workflows/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
