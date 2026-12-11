<!-- source: https://www.palantir.com/docs/foundry/aip-analyst/overview/ | fetched: 2026-12-11 -->
# [](#aip-analyst)AIP Analyst

AIP Analyst is an interface for agentic workflows that lets you use natural language to perform ad-hoc analyses across your Ontology. You can ask AIP Analyst a question, and the agent will answer by autonomously searching your Ontology, creating object sets, and transforming data before generating summaries and visualizations.

## [](#example-workflow)Example workflow

As an example, imagine a user that runs a coffee chain and wants to perform a competitive analysis. They want to examine whether it is viable to open a new location in Northampton, England. To start an analysis, this user can ask "Which coffee shops are within 10km of Northampton? Are any chains particularly prominent?"

AIP Analyst searches across your Ontology for relevant data using multiple search terms to increase the likelihood of finding a relevant object type.

![An AIP Analyst object type search.](/docs/resources/foundry/aip-analyst/aip-analyst-workflow-1.png)

Having found some coffee shops, AIP Analyst examines the data and applies a geospatial filter centered around Northampton.

![AIP Analyst geospatial filters.](/docs/resources/foundry/aip-analyst/aip-analyst-workflow-2.png)

Finally, after performing some additional aggregations on the chains, it generates a summary of the shops within the specified area and competing chains.

![A sample AIP Analyst summary.](/docs/resources/foundry/aip-analyst/aip-analyst-workflow-3.png)

## [](#more-ways-to-use-aip-analyst)More ways to use AIP Analyst

In addition to running ad-hoc analyses, AIP Analyst can:

*   **Save analyses as Compass resources:** Return to your work later or share with collaborators using [analysis resources](/docs/foundry/aip-analyst/analysis-resources/).
*   **Embed in other applications:** Add a [Workshop widget](/docs/foundry/aip-analyst/workshop-widget/) for tighter integration inside a Workshop module, or use [URL parameters](/docs/foundry/aip-analyst/embed/) for iframe embedding in OSDK or other Foundry applications.

Administrators can configure capabilities, group skills, search defaults, and required PDF watermarks in [Control Panel](/docs/foundry/aip-analyst/admin-configuration/).

## [](#resource-consumption)Resource consumption

Because AIP Analyst is agentic, a single question can result in many model calls and many queries against Foundry. Usage comes from two sources: LLM tokens for the agent's own reasoning, and the compute of the Foundry system behind each tool call. That system might be the Ontology, a dataset, or a function.

[Compute usage with AIP Analyst](/docs/foundry/aip-analyst/compute-usage/) covers what each [capability](/docs/foundry/aip-analyst/capabilities/) consumes, how usage is attributed to projects and resources, and how to monitor it. It also includes guidance on when to move work out of the agent's tool loop and into a function or a pro-code agent.

* * *

Note: AIP feature availability is subject to change and may differ between customers.

[←

PREVIOUSAIP Evolve / Overview

](/docs/foundry/aip-evolve/overview/)

[

NEXTCapabilities

→](/docs/foundry/aip-analyst/capabilities/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
