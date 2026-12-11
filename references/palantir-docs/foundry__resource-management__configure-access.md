<!-- source: https://www.palantir.com/docs/foundry/resource-management/configure-access/ | fetched: 2026-12-11 -->
# [](#configure-access)Configure access

By default, users do not have access to Resource Management, with the exception of [project usage](#project-usage). Access is managed through Control Panel [enrollment permissions](/docs/foundry/administration/enrollments-and-organizations-permissions/) and [workspaces](/docs/foundry/administration/configure-workspaces/), and both must be configured for a user to have access.

There are two [roles](/docs/foundry/administration/enrollments-and-organizations-permissions/#roles) in enrollment permissions that control access to Resource Management: **Resource management viewer** and **Resource management administrator**.

*   **Resource management viewer** allows users to view usage and resource allocation.
*   **Resource management administrator** additionally allows users to change resource allocation by creating [Resource Queues](/docs/foundry/resource-management/resource-queues/#create-resource-queues) and allocating projects to [usage accounts](/docs/foundry/resource-management/ecosystem/).

For more details on the associated workflows, view details on the roles in Control Panel. A user needs to have one of these roles in order to view usage data in Resource Management.

Viewing [Foundry usage and limits](/docs/foundry/resource-management/foundry-usage-and-limits/) also requires the **Read usage metrics** operation, with identifier `limitsservice:read-usage-metrics`. This operation is granted by default through the following roles:

*   At the enrollment level: **Resource management viewer** (`enrollment:resource-management-viewer`)
*   At the organization level: **Organization administrator** (`organization:administrator`)

The **Foundry usage & limits** page is hidden when a user does not have this operation.

Resource Management is part of the **Support** workspace in the **Application access** page of Control Panel. A user must have access to the **Resource management** application in this workspace to successfully view or use the application.

## [](#project-usage)Project usage

Access to the [**Project usage**](/docs/foundry/resource-management/project-usage/) page is governed by the security operation "View project usage in Resource Management", with identifier `usage-aggregator:view-project-usage`.

By default, this operation is granted to users with the `Owner` role on the project, but administrators can configure access by [managing roles](/docs/foundry/platform-security-management/manage-roles/) in Foundry Settings.

[←

PREVIOUSOverview

](/docs/foundry/resource-management/overview/)

[

NEXTEcosystem

→](/docs/foundry/resource-management/ecosystem/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
