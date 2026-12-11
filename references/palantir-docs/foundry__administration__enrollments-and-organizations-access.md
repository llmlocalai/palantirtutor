<!-- source: https://www.palantir.com/docs/foundry/administration/enrollments-and-organizations-access/ | fetched: 2026-12-11 -->
# [](#managing-access)Managing access

### [](#who-can-manage-permissions-in-control-panel)Who can manage permissions in Control Panel?

Users granted the **Enrollment administrator** role can manage permissions for their enrollment in the **Enrollment permissions** tab. Conversely, users granted the **Organization administrator** role can manage permissions for their Organization(s) in the **Organization permissions** tab. Users that are not granted those roles will not have access to these tabs.

### [](#why-do-i-not-see-a-certain-settings-tab-in-control-panel)Why do I not see a certain settings tab in Control Panel?

Settings in Control Panel are presented as tabs on the side panel grouped by enrollment / organization levels. These settings tabs are only visible to users who have the relevant permissions. For instance, the **Authentication** tab requires the **Manage SAML providers** workflow.

If you are unable to see a specific settings tab in Control Panel, open the search dialog by clicking on Search in the side panel or using the Cmd+J (MacOS) or Ctrl+J (Windows) keyboard shortcut. You can then search for the relevant setting. If you see a message such as `Contact your organization administrator to grant you access` (as shown below), ask the person who manages permissions for your enrollment/organization to grant you the correct role.

![no access search result](/docs/resources/foundry/administration/no-access-search-result.png)

In some cases, you may see a message like `Contact Palantir Support to unlock these settings`, which indicates a beta or limited-release feature.

![beta search result](/docs/resources/foundry/administration/beta-extension-search-result.png)

If you are unsure which role to grant, use the search feature in **Enrollment/Organization permissions** to look for keywords. This will search over role names, descriptions, and workflows, as well as the setting(s) that each role enables.

![extension search result](/docs/resources/foundry/administration/extension-search-results.png)

## [](#managing-organization-access)Managing Organization access

There are two ways in which a user can access an Organization: as the user's [primary Organization](#primary-organization), or as an Organization for which the user has [guest access](#guest-access-to-organizations).

### [](#primary-organization)Primary Organization

Every user has exactly one primary Organization. A user's primary Organization can be assigned upon user creation, mapped via your SAML setup (available at [**Admin > Authentication > Organization assignment**](/docs/foundry/authentication/org-assignment/)), or managed in the **Users** interface.

A user's primary Organization determines:

*   The Organization that shows up in a user's profile.
*   A user's visibility to users from other Organizations.
*   The default Organization markings for new Projects and groups created by the user; by default, resources are restricted to users within the primary Organization.

### [](#guest-access-to-organizations)Guest access to Organizations

In addition to their primary Organization, users can be granted guest access to other Organizations, directly or through a group. This grants the guest access to that Organization's marking, satisfying that Organization's [access requirement](/docs/foundry/security/orgs-and-spaces/#organizations). Guests can view Projects, files, users, groups, tag categories, and collections in that Organization if they meet the access requirements described below.

To view a resource, guests still need an appropriate [role](/docs/foundry/security/projects-and-roles/#roles), such as Viewer. They must also meet its other [access requirements](/docs/foundry/security/checking-permissions/#access-requirements-and-additional-data-requirements), such as Markings.

For more information on how markings from multiple Organizations interact, see [Combine data from multiple organizations](/docs/foundry/guides-and-workflows/b2b-b2c-collaboration/#combine-data-from-multiple-organizations).

A guest's ability to discover users and groups depends on the Organization's [member discovery settings](/docs/foundry/administration/configure-user-and-group-visibility/) or permissions granted through Control Panel roles. For details on group discovery and membership permissions, see [Group visibility and permissions](/docs/foundry/platform-security-management/manage-groups/#group-visibility-and-permissions).

For example, assume Alice has guest access to Organization X and [**Discover users**](/docs/foundry/administration/configure-user-and-group-visibility/) is enabled for Organization X. Through guest access, Alice can discover users whose primary Organization is X. Guest access alone does not let Alice discover other guests of X. Users whose primary Organization is X can discover its guests when **Discover users** is enabled. A Control Panel role that includes **Manage users in the organization** still grants user discovery when **Discover users** is disabled.

You can add guests to your Organization from the **Guest membership** tab of the **Organization Permissions** page.

![Manage organization guest membership](/docs/resources/foundry/administration/manage-guests.png)

[←

PREVIOUSPermissions

](/docs/foundry/administration/enrollments-and-organizations-permissions/)

[

NEXTRetention policies

→](/docs/foundry/administration/enrollments-and-organizations-retention/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
