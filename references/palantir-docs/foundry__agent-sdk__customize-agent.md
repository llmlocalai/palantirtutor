<!-- source: https://www.palantir.com/docs/foundry/agent-sdk/customize-agent/ | fetched: 2026-12-11 -->
# [](#customize-agents-with-agent-sdk)Customize agents with Agent SDK

An Agent SDK definition combines a model, a system prompt, and tools. The SDK uses these to respond to messages in a durable [session](/docs/foundry/aip/agent-stack/#sessions). Follow the [getting started guide](/docs/foundry/agent-sdk/getting-started/) to create and publish an agent before adding the features to your agent:

*   [System prompt](#system-prompt)
*   [Model](#model)
*   [Tools](#tools)
*   [Ontology interaction](#ontology-interaction)
*   [Agent state and creation arguments](#agent-state-and-creation-arguments)

## [](#system-prompt)System prompt

The `systemPrompt` option tells the agent how it should respond. Provide a function that returns text parts with `SystemPromptRenderResult.ready`.

Copied!

`1 2 3 4 5 6 7`
`import { SystemPromptRenderResult } from "@palantir/agents";  // Inside defineAgent({ ... }) systemPrompt: () =>     SystemPromptRenderResult.ready([         { type: "text", text: "You are a helpful agent..." },     ]),`

For more system prompt customization options, see the [advanced customization guide](/docs/foundry/agent-sdk/advanced-customization/#system-prompt).

## [](#model)Model

The `model` option determines which language model answers each request. Depending on what model was chosen at bootstrapping time, your template will have the corresponding model pre-filled.

Copied!

`1 2 3 4 5 6 7 8`
`import { Aliases } from "@osdk/functions"; import { anthropic } from "@palantir/agents";  // Inside defineAgent({ ... }): model: anthropic({     modelRid: Aliases.model("model").rid,     modelSettings: { max_tokens: 4096 }, }),`

The package also provides `openAi`, `openAiChat`, `google`, and `xAi` constructors. To update the model, import the desired model from the **Resource imports** sidebar and use the corresponding constructor.

![The resource imports panel shows the Models option under Add.](/docs/resources/foundry/agent-sdk/import-model.png)

After importing the model, you can use it in code through the alias it was imported with.

For custom model implementations, state-based model selection, and provider settings, see the guide to [advanced model customization](/docs/foundry/agent-sdk/advanced-customization/#model).

## [](#tools)Tools

Tools let the model request information or actions during a session. Each tool has a name, description, and argument schema that the SDK presents to the model. When the model calls a tool, the SDK runs its `execute` function.

Tools in the Agent SDK return context items. The context items will be rendered as that tool call's result for the next model request.

For example, a weather tool can return a string context item. The item renders its `text` field for the model:

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28`
``import { Message, RenderResult, UserMessagePart, zodContextItem, zodTool } from "@palantir/agents"; import { z } from "zod";  const StringContextItem = zodContextItem({     type: "string-result",     dataSchema: z.object({ text: z.string() }),     createArgsSchema: z.object({ text: z.string() }),     create: args => ({ data: args }),     render: ({ text }) => RenderResult.ready([         Message.user(UserMessagePart.text(text))     ]), });  const WeatherTool = zodTool({     name: "get_weather",     description: "Get the weather for a city",     argumentSchema: z.object({ city: z.string() }),     execute: async ({ city }) => ({         contextItems: [{             contextItemType: StringContextItem.type,             createArgs: { text: `Weather in ${city} is sunny.` },         }]     }), });  // Inside defineAgent({ ... }): contextItemDefinitions: [StringContextItem], tools: () => [WeatherTool],``

If an error is thrown during the execution of a tool, the failure will be rendered to the model on the next turn.

See [advanced concepts](/docs/foundry/agent-sdk/advanced-customization/#tools) for examples of tool results, long-running lookups, dynamic tool lists, and user interaction.

## [](#ontology-interaction)Ontology interaction

Use the [TypeScript OSDK](/docs/foundry/ontology-sdk/typescript-osdk/) to read objects, apply actions, and execute functions from an agent.

To use Ontology resources in your agent, you _must_ import them from the **Resource imports** sidebar. Failure to do so will result in permissioning errors.

### [](#apply-an-action)Apply an action

An action lets the agent make an Ontology edit. To enable calling actions, **scoped mode** must be enabled for your agent. Navigate to the **Resource imports** sidebar and select **Scope settings**.

![The Resource imports sidebar shows the Scope settings control.](/docs/resources/foundry/agent-sdk/open-scope-settings.png)

Once there, turn on **Enable scoped mode**.

![The Scope settings panel shows Enable scoped mode turned on.](/docs/resources/foundry/agent-sdk/enable-scoped-mode.png)

Now, write a tool that calls an action when it executes:

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21`
`import { assignTicket } from "@ontology/sdk"; import { getClient } from "@palantir/agents-core";  const AssignTicket = zodTool({     name: "assign_ticket",     description: "Assign a support ticket to a user",     argumentSchema: z.object({ ticketId: z.string(), assigneeId: z.string() }),     execute: async ({ ticketId, assigneeId }) => {         const client = getClient();         await client(assignTicket).applyAction({ ticketId, assigneeId });         return {             contextItems: [                 {                     contextItemType: StringContextItem.type,                     createArgs: { text: "Ticket assigned." },                 },             ],             events: [],         };     }, });`

### [](#call-a-function)Call a function

A function can compute a result without editing the Ontology. Return the result as a context item so that the model can see it:

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23`
`import { getTicketSummary } from "@ontology/sdk"; import { getClient } from "@palantir/agents-core";  const SummarizeTicket = zodTool({     name: "summarize_ticket",     description: "Summarize a support ticket",     argumentSchema: z.object({ ticketId: z.string() }),     execute: async ({ ticketId }) => {         const client = getClient();         const summary = await client(getTicketSummary).executeFunction({             ticketId,         });         return {             contextItems: [                 {                     contextItemType: StringContextItem.type,                     createArgs: { text: summary },                 },             ],             events: [],         };     }, });`

### [](#load-object-data-into-context)Load object data into context

Fetch an object through the OSDK and return its relevant properties in a context item. The SDK renders the item in the tool result for the next model request:

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22`
``import { SupportTicket } from "@ontology/sdk"; import { getClient } from "@palantir/agents-core";  const GetTicket = zodTool({     name: "get_ticket",     description: "Load a support ticket",     argumentSchema: z.object({ ticketId: z.string() }),     execute: async ({ ticketId }) => {         const ticket = await getClient()(SupportTicket).fetchOne(ticketId);         return {             contextItems: [                 {                     contextItemType: StringContextItem.type,                     createArgs: {                         text: `Ticket ${ticket.$primaryKey}: ${ticket.title} (${ticket.status})`,                     },                 },             ],             events: [],         };     }, });``

For long-running object loads, use a [custom context item](/docs/foundry/agent-sdk/advanced-customization/#custom-tool-loading-ui) to show progress while the tool waits. Replace these illustrative resource names and parameters with those generated for your Ontology.

## [](#agent-state-and-creation-arguments)Agent state and creation arguments

Each agent has its own agent state. Agent state is strongly typed and can be used to:

*   Render something about your agent and its current state in a UI
*   Hold values that are used in your tool calls
*   Dynamically derive the model, system prompt, or tools
*   Track agent progress and status

Agents additionally can take in arguments when they are created. Set `createSessionArgsSchema` to declare your argument types. Arguments can be stored in agent state, which can then expose them to tools or your system prompt later on.

Copied!

`1 2 3 4 5 6`
`import { z } from "zod";  // Inside defineAgent({ ... }): agentStateSchema: z.object({ audience: z.string() }), createSessionArgsSchema: z.object({ audience: z.string() }), createSession: args => ({ agentState: { audience: args.audience } }),`

To modify your agent state as your agent runs, see the guide to [custom events](/docs/foundry/agent-sdk/advanced-customization/#custom-events).

[←

PREVIOUSGetting started

](/docs/foundry/agent-sdk/getting-started/)

[

NEXTAdvanced customization

→](/docs/foundry/agent-sdk/advanced-customization/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
