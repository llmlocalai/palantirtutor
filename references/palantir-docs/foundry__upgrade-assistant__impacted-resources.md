<!-- source: https://www.palantir.com/docs/foundry/upgrade-assistant/impacted-resources/ | fetched: 2026-12-11 -->
# [](#identifying-impacted-resources)Identifying impacted resources

Before announcing a [platform change](/docs/foundry/upgrade-assistant/platform-changes/), Palantir writes telemetry that identifies any potentially impacted resource. For example, before announcing the platform's deprecation of Python 2 in favor of Python 3, Palantir identified all repositories still using Python 2 and made the list of repositories available in Upgrade Assistant.

![img](/docs/resources/foundry/upgrade-assistant/impacted-resources.png)

Most of the telemetry powering Upgrade Assistant is implemented as a background task, so it is not updated in real time. Taking the Python 2 deprecation as an example: if you upgraded one of the repositories to Python 3 in preparation for the Python 2 deprecation, you would need to wait up to 24 hours for the repository to show as compliant in Upgrade Assistant.

Additionally, because each platform change is different, there is no standard way to identify potentially-impacted resources. However, changes announced in Upgrade Assistant may contain details about the telemetry in their description.

[←

PREVIOUSPlatform changes

](/docs/foundry/upgrade-assistant/platform-changes/)

[

NEXTResource assignment

→](/docs/foundry/upgrade-assistant/resource-assignment/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
