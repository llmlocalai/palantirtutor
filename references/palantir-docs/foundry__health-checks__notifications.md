<!-- source: https://www.palantir.com/docs/foundry/health-checks/notifications/ | fetched: 2026-12-12 -->
# [](#notifications-and-issues)Notifications and issues

Data Health is integrated with Foundry Notifications and Emails to provide in-platform notifications and emails, respectively, in the event of a failed check.

## [](#foundry-notifications)Foundry Notifications

Data Health will always send an in-platform notification to [watchers](/docs/foundry/health-checks/watching-checks/) of failed checks:

![Notifications](/docs/resources/foundry/health-checks/notifications.png)

## [](#email-notifications)Email Notifications

As a watcher of a check, you can also enable email notifications for failed checks. You can change your email and notification preferences by navigating to the **Profile Icon** in the upper right corner, clicking on **Settings** and then navigating to the **Notifications** tab:

![Notification Settings](/docs/resources/foundry/health-checks/notification-settings.png)

To receive updates on checks make sure to check everything under the **Builds** section.

## [](#integrating-with-issues)Integrating with Issues

You can also configure Data Health to automatically report an Issue when a check fails to make further debugging & discussion easier:

![Issues](/docs/resources/foundry/health-checks/issues.png)

To enable Issue reporting, you just need to tick the **Automatically create an issue when this check fails** box when creating/editing a check:

![Enabling Issues](/docs/resources/foundry/health-checks/enabling-issues.png)

You can also automatically assign the created issue to a specific user by entering their name in the box below.

Data Health will file an issue upon check failure, but it can also automatically close the issue once the check resolves.

[←

PREVIOUSWatching checks

](/docs/foundry/health-checks/watching-checks/)

[

NEXTAdd health checks to a Marketplace product

→](/docs/foundry/health-checks/marketplace-data-health/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
