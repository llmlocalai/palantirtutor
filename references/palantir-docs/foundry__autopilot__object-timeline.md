<!-- source: https://www.palantir.com/docs/foundry/autopilot/object-timeline/ | fetched: 2026-12-12 -->
# [](#object-timeline)Object timeline

The object timeline view displays the full change history of a single object in chronological order, attributing each change to the agent or human that made it. This view helps you trace an edit back to the execution that produced it, review the token usage and runtime behind it, and identify steps to optimize.

![Object timeline view in Autopilot.](/docs/resources/foundry/autopilot/aip_autopilot_object_timeline.png)

To access the object timeline, do one of the following:

*   In [Autopilot](/docs/foundry/autopilot/overview/), switch from the [graph view](/docs/foundry/autopilot/workbench-graph/) to the object timeline.
    
    ![Object timeline from Autopilot.](/docs/resources/foundry/autopilot/autopilot_go_to_object_timeline.png?width=500)
*   In [Object Explorer](/docs/foundry/object-explorer/overview/), choose **More** on an object view if edit history is turned on for your object.
    
    ![Object timeline from Object Explorer.](/docs/resources/foundry/autopilot/autopilot_object_timeline_oe.png?width=500)

## [](#review-object-activity)Review object activity

The object timeline shows edits performed by agents or humans with full attribution for each change. You can:

*   See which agents or humans acted on an object.
*   Monitor token usage, agentic coverage, and runtime.
*   Trace an edit back to the execution that produced it.

## [](#review-summary-metrics)Review summary metrics

Summary metrics for the object give you a starting point for optimization:

*   **Total token usage:** The number of tokens consumed across all executions.
*   **Total runtime:** The length of time from the first to the last execution.
*   **Waiting time:** The amount of time spent waiting for human input, shown in the same cell as total runtime.
*   **Agentic coverage:** How much of the object's history was driven by agents versus humans.

## [](#optimize-your-workflow)Optimize your workflow

Use the timeline and the summary metrics to find where your workflow spends the most time and tokens:

*   **Token usage per step** lets you quickly identify which steps consume the most, so you know where to focus, whether that is refining your prompt or switching models.
*   **At-a-glance time breakdown** helps you spot where you are losing time in the run, so you can identify manual steps that could be automated to cut down overall workflow duration.

## [](#explore-the-timeline)Explore the timeline

Each row in the timeline represents an agent or human that acted on the object:

*   **Bars:** Represent executions.
*   **Diamond markers:** Represent edits made to the object in the Ontology through an action.

The rows and markers are displayed together chronologically, showing how different actors worked on the same object over time. The timeline also helps you identify overlapping activity and understand when one execution picked up from another.

![Object timeline view with executions in Autopilot.](/docs/resources/foundry/autopilot/autopilot_object_timeline_executions.png)

Select a bar or diamond marker to open a side panel with details about the selected activity, including:

*   Execution metrics, such as token usage, runtime, and cost.
*   The edits made to the object.
*   The execution responsible for each edit.

Use the side panel to trace an object edit back to the execution and investigate the activity contributing to the object's overall runtime and cost.

[←

PREVIOUSDependency graph view

](/docs/foundry/autopilot/workbench-graph/)

[

NEXTAutomation events

→](/docs/foundry/autopilot/automation-events/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
