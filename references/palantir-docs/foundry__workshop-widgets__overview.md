<!-- source: https://www.palantir.com/docs/foundry/workshop-widgets/overview/ | fetched: 2026-12-11 -->
# [](#workshop-widgets)Workshop widgets

This section documents the Workshop widgets available in Foundry, grouped by the function they serve in an application. Each entry links to its reference documentation.

Learn how to [configure widgets and connect them with variables](/docs/foundry/workshop/concepts-widgets/). For other Foundry applications you can embed, see [Embedded resources in Workshop](/docs/foundry/workshop/capabilities-embedded-resources/).

## [](#core-display)Core display

*   **[Button Group](/docs/foundry/workshop-widgets/button-group/):** Triggers actions, Workshop events, URLs, object set exports, function-backed exports, and media exports from configurable buttons.
*   **[Metric Card](/docs/foundry/workshop-widgets/metric-card/):** Renders a configurable card to highlight key metrics.
*   **[Object List](/docs/foundry/workshop-widgets/object-list/):** Renders an object set in a list display with each object displayed as a card.
*   **[Object Table](/docs/foundry/workshop-widgets/object-table/):** Renders an object set in a tabular display with each object displayed as a row.
*   **[Object View](/docs/foundry/workshop-widgets/object-view/):** Renders Object Explorer’s object view for a single object.
*   **[Pivot Table](/docs/foundry/workshop-widgets/pivot-table/):** Enables the dynamic grouping and aggregation of object data and then displays this aggregated data in tabular form.

## [](#filtering-and-selection)Filtering and selection

Many filtering widgets output an object set filter variable, which captures the current filter state and can be applied to object set variables or reused in widget configurations. Learn more about configuring default filters and filter value extraction in [Object set filter variables](/docs/foundry/workshop/object-set-filter-variables/).

*   **[Checkbox](/docs/foundry/workshop-widgets/checkbox/):** Provides a checkbox that the user can toggle on or off.
*   **[Date input](/docs/foundry/workshop-widgets/date-input/):** Lets users enter a single date or date range.
*   **[Date and Time Picker](/docs/foundry/workshop-widgets/date-time-picker/):** Allows the user to enter a single date and time value.
*   **[Exploration Filter Pills](/docs/foundry/workshop-widgets/exploration-filter-pills/):** Allows the user to visualize and apply filters to an object set.
*   **[Exploration Search Bar](/docs/foundry/workshop-widgets/exploration-search-bar/):** Allows the user to visualize and apply filters to an object set through property types and linked object types.
*   **[Filter List](/docs/foundry/workshop-widgets/filter-list/):** Renders property filters as histograms, distribution charts, date pickers, and type-ahead selectors. You can also filter by object type or keyword.
*   **[Object Dropdown](/docs/foundry/workshop-widgets/object-dropdown/):** Allows the user to select a single object from a list of objects.
*   **[Objects selector](/docs/foundry/workshop-widgets/object-selector/):** Lets users select multiple objects from a list of objects.
*   **[Prominent Terms \[Beta\]](/docs/foundry/workshop-widgets/prominent-terms/):** Displays the total number of matches on an object set for prominently used terms.
*   **[String selector](/docs/foundry/workshop-widgets/string-selector/):** Lets users select one or more strings from a list of strings.
*   **[User Select](/docs/foundry/workshop-widgets/user-select/):** Allows the user to select one or more Palantir users from a dropdown menu.

## [](#events-actions-and-edits)Events, actions, and edits

*   **[Action Log Timeline](/docs/foundry/workshop-widgets/action-log-timeline/):** Renders object action logs in a temporal view.
*   **[Comments](/docs/foundry/workshop-widgets/comments/):** Enables collaboration in a Workshop module.
*   **[Edits History](/docs/foundry/workshop-widgets/edits-history/):** Displays the user edits made to an object's properties after edit history tracking is enabled for the object type.
*   **[Inline Action Form](/docs/foundry/workshop-widgets/inline-action-form/):** Lets users create, modify, or delete objects or links through forms or tables configured on Ontology action types.
*   **[Numeric Input](/docs/foundry/workshop-widgets/numeric-input/):** Allows the user to enter a numeric value.
*   **[Stepper](/docs/foundry/workshop-widgets/stepper/):** Guides users through a multi-step workflow and highlights the step that matches the selected tab or current page.
*   **[Tabs](/docs/foundry/workshop-widgets/tabs/):** Displays tabs that trigger Workshop events to navigate between pages and layers of a module.
*   **[Text Input](/docs/foundry/workshop-widgets/text-input/):** Allows the user to input text.
*   **[Auto-refresh toggle](/docs/foundry/workshop/auto-refresh/#auto-refresh-toggle-widget):** Lets users pause and resume auto-refresh updates during their session.

Other widgets, such as the [Metric Card](/docs/foundry/workshop-widgets/metric-card/), also support triggering commands, actions, or events through configuration options such as **Interactive metric**.

## [](#text-display)Text display

*   **[Data Freshness](/docs/foundry/workshop-widgets/data-freshness/):** Displays the **Last Updated** timestamp of the most recent index time for configured object types and datasources.
*   **[Header text](/docs/foundry/workshop-widgets/header-text/):** Renders two rows of text optimized for display in a header.
*   **[Linked Compass Resources](/docs/foundry/workshop-widgets/linked-compass-resources/):** Renders Compass resources linked to an object.
*   **[Links](/docs/foundry/workshop-widgets/links/):** Renders the link types and linked objects of an object set in expandable and collapsible sections.
*   **[Markdown](/docs/foundry/workshop-widgets/markdown/):** Displays formatted text and can optionally configure object references in text.
*   **[Object Set Title](/docs/foundry/workshop-widgets/object-set-title/):** Displays a summary of a given object set as a title.
*   **[Property list](/docs/foundry/workshop-widgets/property-list/):** Displays a configurable list of properties from a single object.
*   **[Resource List](/docs/foundry/workshop-widgets/resource-list/):** Displays various types of Foundry resources.

## [](#visual-display)Visual display

*   **[XY Chart](/docs/foundry/workshop-widgets/xy-chart/):** Visualizes an object set as a configurable bar, line, or scatter chart with support for multiple series, axes, and styling options.
*   **[Free-form Analysis](/docs/foundry/workshop-widgets/free-form-analysis/):** Enables users to independently investigate object data with flexibility, within the framework of the Workshop application.
*   **[Gantt Chart](/docs/foundry/workshop-widgets/gantt-chart/):** Displays objects with time properties in a horizontal timeline view.
*   **[Map \[Legacy\]](/docs/foundry/workshop-widgets/map-legacy/):** The previous version of the Map widget. Use the [Map](/docs/foundry/workshop-widgets/map/) widget when building a new module.
*   **[Map](/docs/foundry/workshop-widgets/map/):** Displays an object set as a configurable, interactive geospatial visualization.
*   **[Pie Chart](/docs/foundry/workshop-widgets/pie-chart/):** Visualizes object data as a pie or donut chart.
*   **[Status tracker](/docs/foundry/workshop-widgets/status-tracker/):** Displays statuses of a process on a timeline.
*   **[Time Series Analysis](/docs/foundry/workshop-widgets/time-series-analysis/):** Lets users investigate time series data within a Workshop application.
*   **[Timeline](/docs/foundry/workshop-widgets/timeline/):** Visualizes temporal data, rendering objects as events in a timeline.
*   **[Vega Chart](/docs/foundry/workshop-widgets/vega-chart/):** Lets users create fully customizable charts using the Vega and Vega-Lite grammars.
*   **[Chart: Waterfall](/docs/foundry/workshop-widgets/waterfall-chart/):** Visualizes object data as a waterfall chart.

## [](#aip)AIP

*   **[AIP Generated Content](/docs/foundry/workshop-widgets/aip-generated-content/):** Displays the response from an AIP Logic function or streams the response from an LLM.
*   **[AIP Chatbot](/docs/foundry/workshop-widgets/aip-chatbot/):** Provides interactive assistants equipped with enterprise-specific information and tools in operational workflows.
*   **[AIP Analyst](/docs/foundry/workshop-widgets/aip-analyst/):** Provides AI-powered analysis capabilities directly in a Workshop module.

## [](#observability)Observability

*   **[Observability Chart](/docs/foundry/workshop-widgets/observability-chart/):** Plots platform telemetry for a single resource over time, such as execution counts, latency, and compute utilization.

## [](#media-processing)Media processing

*   **[Audio and Transcription Display](/docs/foundry/workshop-widgets/audio-display/):** Plays back audio from a media reference property on an object, and displays transcriptions from an object set of transcription segments.
*   **[Audio Recorder](/docs/foundry/workshop-widgets/audio-recorder/):** Records audio and uploads recordings to a media reference property or a specified media set.
*   **[Image Annotation](/docs/foundry/workshop-widgets/image-annotation/):** Lets users annotate images by drawing rectangles around areas of interest.
*   **[Image display](/docs/foundry/workshop-widgets/image-display/):** Displays an image stored in a media set, using a media reference property on an object.
*   **[Media Preview](/docs/foundry/workshop-widgets/media-preview/):** Renders a preview of media, such as a PNG, JPEG, or PDF file, from a URL, Foundry RID, or Base64-encoded string. It can also display Base64-encoded visualizations returned by functions.
*   **[Media uploader (Legacy)](/docs/foundry/workshop-widgets/media-uploader/):** Uploads media files to Foundry and triggers actions using uploaded files as input. For media set uploads, use an action form opened by a Button Group or an Inline Action Form.
*   **[PDF Viewer](/docs/foundry/workshop-widgets/pdf-viewer/):** Renders PDF files with keyword search capabilities.
*   **[Spreadsheet Display](/docs/foundry/workshop-widgets/spreadsheet-display/):** Displays spreadsheet files from a media reference property on an object, so users can view, search, and annotate spreadsheet content.
*   **[Video Display](/docs/foundry/workshop-widgets/video-display/):** Displays video from a media reference property on an object.

## [](#advanced-and-custom-widgets)Advanced and custom widgets

*   **[Embedded Module](/docs/foundry/workshop-widgets/embedded-module/):** Embeds another Workshop module as a widget.
*   **[Custom widget](/docs/foundry/workshop-widgets/custom-widget/):** Embeds custom frontend code from a published widget set. This is the recommended workflow for extending Workshop with a custom widget.
*   **[Iframe](/docs/foundry/workshop-widgets/iframe/):** Embeds a Slate application, a Developer Console application, or another URL. Its bidirectional configuration lets an embedded application exchange variables and events with Workshop.

See [Embedded resources in Workshop](/docs/foundry/workshop/capabilities-embedded-resources/) for additional options, including Quiver dashboards, Notepad documents, and Vertex graphs.

For cross-application interactivity, use [App Pairing](/docs/foundry/workshop/widgets-app-pairing/) to connect supported Palantir applications to a Workshop module, so changes in one application update the paired module and vice versa.

## [](#mobile)Mobile

*   **[Current Location Manager](/docs/foundry/workshop-widgets/current-location/):** Prompts users to share their location and publishes the detected location as a string variable.
*   **[Mobile Navigation Bar](/docs/foundry/workshop-widgets/mobile-navbar/):** Allows your users to navigate between top-level pages on a touch-enabled device.
*   **[QR Code Reader](/docs/foundry/workshop-widgets/qr-reader/):** Provides a configurable button for scanning QR codes or barcodes with a system camera.

## [](#scenarios-legacy)Scenarios \[Legacy\]

Legacy

[Workshop scenarios](/docs/foundry/workshop/scenarios-overview/) are in the [legacy](/docs/foundry/platform-overview/development-life-cycle/) phase of development, and no additional development is expected. Full support remains available. We recommend using [Ontology scenarios](/docs/foundry/ontology/overview-ontology-scenario/) when building a new module or updating existing workflows.

*   **[Scenario Manager](/docs/foundry/workshop-widgets/scenario-manager/):** Allows a user to interactively create and manage scenarios in a Workshop module.
*   **[Scenario Selector](/docs/foundry/workshop-widgets/scenario-selector/):** Allows a user to select scenarios from a list and output an active scenario or scenario array.
*   **[Scenario Summary](/docs/foundry/workshop-widgets/scenario-summary/):** Displays the list of actions associated with a selected scenario.

[←

PREVIOUSWorkshop / Mobile / Network access and authentication

](/docs/foundry/workshop/mobile-access/)

[

NEXTCore display / Button Group

→](/docs/foundry/workshop-widgets/button-group/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
