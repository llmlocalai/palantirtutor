<!-- source: https://www.palantir.com/docs/foundry/agent-builder/overview/ | fetched: 2026-12-11 -->
# [](#agent-builder)Agent Builder

Beta

Agent Builder is in the [beta](/docs/foundry/platform-overview/development-life-cycle/) phase of development and may not be available on your enrollment. Functionality may change during active development.

Agent Builder is a visual interface for creating and publishing agents. Configure instructions, inputs, pre-computed variables, and tools, and preview how the agent responds to requests.

## [](#example-workflow)Example workflow

Imagine an airline operations team responding to flight disruptions. They need to identify affected bookings and recommend alternate flights or hotel accommodations for passengers.

With Agent Builder, the team configures an agent that accepts an airport code and an option to include partner flights. They add these inputs to the prompt to tell the agent which airport to investigate and whether to consider partner flights.

![Agent Builder editor for a flight booking agent, showing inputs, pre-computed variables, tools, the system prompt, and the preview panel.](/docs/resources/foundry/agent-builder/rebooking-agent-overview.png)

Before the agent runs, a pre-computed variable filters for canceled flights, then finds the bookings on those flights. The team adds the resulting object set to the system prompt so the agent can use those bookings when recommending alternatives.

![A pre-computed variable in Agent Builder showing an object set of canceled flights and a search for related bookings.](/docs/resources/foundry/agent-builder/flight-agent-variables.png)

The team adds a custom tool to check hotel inventory, Ontology SQL tools to query flight and booking data, and actions to propose booking changes.

![A custom hotel inventory tool in Agent Builder showing hotel ID and date inputs, a search of related inventory records, and a string output.](/docs/resources/foundry/agent-builder/flight-agent-custom-tool.png)

To test the agent, an operator enters a sample airport code and sets whether to include partner flights before starting a session. The **Preview** tab shows the conversation, while **Debug** shows the run details, including pre-run variables, messages, and tool calls.

![Three Agent Builder screenshots show the sample inputs, the Preview tab with completed tool calls and proposed booking changes, and the Debug tab with run details.](/docs/resources/foundry/agent-builder/flight-agent-preview.png)

After testing, the team publishes the agent as a Compass resource. They can inspect its sessions and debug unexpected behavior in [Agent Manager](/docs/foundry/aip/agent-stack/#observe-and-interact-with-agents). They can also embed the agent in [Workshop](/docs/foundry/workshop/overview/) or run it in [Automate](/docs/foundry/automate/overview/).

To build your own agent, learn how its parts work together in [Core concepts](/docs/foundry/agent-builder/core-concepts/), then follow the [getting started guide](/docs/foundry/agent-builder/getting-started/).

[←

PREVIOUSOverview

](/docs/foundry/aip/agent-stack/)

[

NEXTCore concepts

→](/docs/foundry/agent-builder/core-concepts/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
