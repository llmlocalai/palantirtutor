<!-- source: https://www.palantir.com/docs/foundry/notepad/snapshot-widgets/ | fetched: 2026-12-11 -->
# [](#lock-widget-data)Lock widget data

Lock data permissions

Locking data on a widget creates a static snapshot of the widget as it appears to the user who clicks **Lock data**. This snapshot will be visible to any user who has access to the Notepad document and meets the mandatory security controls ([markings](/docs/foundry/security/markings/)) for the widget's source and for any resources that supply data to the widget.  
  
For all lockable widgets other than Contour widgets, it is not possible to "lock data" in cases when a [restricted view](/docs/foundry/security/restricted-views/) supplies data to the visualization or when appropriate access controls cannot be reliably determined. Review the _Interactive locking for Contour widgets_ callout below for additional information.  
  
Also, like other derived artifacts in Foundry, users are not required to have a [role](/docs/foundry/security/projects-and-roles/#roles) on the source resource or on the other resources that supply data to the visualization.  
  
Foundry administrators can require users to provide justification before locking data by configuring the **Notepad lock data** [checkpoint](/docs/foundry/checkpoints/overview/).  
  
_Updated February 2024_

By default, Notepad will update embedded charts and tables in a document as the underlying source data changes. If you do not want a widget to display updated data, you can create a static snapshot of a widget by clicking the **Lock data** button in the widget footer; the **Lock data** button appears when a widget is selected and hovered over.

Interactive locking for Contour widgets

The lock data feature on the Contour widget functions differently from other widgets. When applied, it locks both the visualization and data of the Contour widget while still allowing user interaction. Interactively locked widgets will not load the locked visual if the backing transactions have been deleted either manually or by a retention policy. Contour widgets will not lock if they are configured with [Notepad template input parameters](/docs/foundry/notepad/templates-inputs/).  
  
For more information about the Contour chart widget, refer to the [widget documentation.](/docs/foundry/notepad/widgets-contour-chart/)

Locked widgets display the preserved snapshot of the widget along with a lock symbol and the time of snapshot creation. You can unlock a widget again by clicking the **Update data** button in the footer, though unlocking will cause the current snapshot to be lost.

![snapshot\_widgets\_freeze\_unfreeze](/docs/resources/foundry/notepad/snapshot_widgets_freeze_unfreeze.png)

## [](#lock-or-unlock-all-widgets)Lock or unlock all widgets

Users can select the **Actions** menu in the top-right of their screen to lock or unlock data for widgets in their Notepad.

![The Actions dropdown menu is displayed, where a user can lock or unlock data for the widgets in their Notepad.](/docs/resources/foundry/notepad/lock_or_unlock_all_widgets.png)

[←

PREVIOUSEmbed widgets

](/docs/foundry/notepad/embed-widgets/)

[

NEXTVersion history

→](/docs/foundry/notepad/version-history/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
