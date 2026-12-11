<!-- source: https://www.palantir.com/docs/foundry/slate/navigation/ | fetched: 2026-12-11 -->
# [](#navigation)Navigation

There are four main areas of Slate in edit mode:

![Slate in edit mode with the action bar, widget list, canvas, and widget editor labeled one through four.](/docs/resources/foundry/slate/slate-ui-annotated.png)

1.  **Action bar:** In edit mode, this bar contains the application name and controls to save the application or switch to view mode. Standalone mode, outside the Foundry workspace, also includes an **Actions** dropdown. In view mode, the application header and **Actions** menu depend on the application's settings.
2.  **Widget List:** The Widget List is where all the widgets in your application are listed. If you have a toolbar in your application, the list is divided into toolbar widgets and canvas widgets.
3.  **Canvas:** This is the workspace for your application. Here you can rearrange widgets and test layout options. You can change the screen size using the dropdown at the top right to preview how your application will look on different screens.
4.  **Widget Editor:** When you select a widget, either from the list or from the canvas, the [Widget Editor](#widget-editor) lets you configure that widget.

Hover over the icons in the left sidebar to display their names. Use the sidebar to open editing panels, including:

*   [Queries editor](/docs/foundry/slate/concepts-queries/)
*   [Functions editor](/docs/foundry/slate/concepts-functions/)
*   Platform editor
    *   [Object sets](/docs/foundry/slate/concepts-object-sets/)
    *   [Object context](/docs/foundry/slate/concepts-object-context/)
    *   [Foundry Functions](/docs/foundry/slate/concepts-foundry-functions/)
*   [Events editor](/docs/foundry/slate/concepts-events/)
*   [Dependency graph](/docs/foundry/slate/applications-dependencies/)
*   [Styles editor](/docs/foundry/slate/concepts-styles/)
*   [Variables editor](/docs/foundry/slate/concepts-variables/)

The **global search** in editor mode, accessed with the keyboard shortcut `Cmd+K` (macOS) or `Ctrl+K` (Windows), allows you to search and go to Slate queries, functions, objects, variables and widgets. Slate's global search will also keep a history of your searches to prioritize recent results. Selecting the result will open up the appropriate Slate editor panel.

![cmd-k-history](/docs/resources/foundry/slate/cmd-k-history.png)

## [](#undo-support)Undo support

Slate supports undoing deletions for all resource types, including widgets, folders, dataset syncs, functions, object sets, object contexts, variables, queries, partials, event-actions, and container tabs. To undo a deletion, select the undo button in the toast that appears after the deletion, or use the keyboard shortcut `Cmd+Z` (macOS) or `Ctrl+Z` (Windows).

Undoing a widget deletion restores its event and action wirings, including cases where a surviving widget's event was wired to the deleted widget's action. Only one undo toast is displayed at a time: a new deletion replaces the previous toast, and any document edit dismisses the pending toast.

## [](#widget-editor)Widget Editor

The Widget Editor provides the following tabs. The available tabs depend on the selected widget.

**Properties tab:** This is the main editing tab. Use this tab to change the widget’s properties. The options available vary by type of widget.

![The Properties tab of a Bar chart widget.](/docs/resources/foundry/slate/widget-editor-property-tab.png)

**Styling tab:** Set the position and size of your widget, and apply custom styling. This tab is available for all widgets except Toast widgets.

![The Styling tab with position, size, Additional CSS classes, and Custom styles controls.](/docs/resources/foundry/slate/widget-editor-layout-tab.png)

**Events tab:** Some widgets have associated events, which you can configure here.

![The Events tab with the Create event button.](/docs/resources/foundry/slate/widget-editor-events-tab.png)

**Raw tab:** If the **Properties** tab does not provide the setting you need, edit the widget's raw JSON configuration in this tab. Each widget starts with template code containing the most commonly used attributes, and fields changed in the **Properties** tab also appear in the **Raw** tab. The editor displays JSON errors and enables **Update widget** only after you make a valid change. For interaction properties with long values, select **Show more** to expand or collapse the full content.

State that is not exposed through the **Properties** tab is managed internally by Slate, so you should closely review any modifications you make to Slate's default values in the **Raw** tab to avoid unexpected behavior.

![The Raw tab displaying the widget's JSON configuration.](/docs/resources/foundry/slate/widget-editor-json-tab.png)

[←

PREVIOUSSlate alternatives

](/docs/foundry/slate/slate-alternatives/)

[

NEXTFAQ

→](/docs/foundry/slate/faq/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
