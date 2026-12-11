<!-- source: https://www.palantir.com/docs/foundry/compass/create-a-project/ | fetched: 2026-12-11 -->
# [](#create-a-project)Create a Project

If you have the [appropriate permissions](/docs/foundry/security/projects-and-roles/#create-projects), you can create new Projects by navigating to the Projects landing page and selecting **\+ New project** located in the upper right.

![Create new project option](/docs/resources/foundry/compass/new-project.png?width=250)

Select **Project** to open a **Create new project** pane.

![Create new project prompt.](/docs/resources/foundry/compass/create-new-project.png?width=300)

Name your Project, add an optional description, and select a location ([**space**](/docs/foundry/security/orgs-and-spaces/#spaces)) where your Project will live. You can also change the default role for users within your Organization.

To set the default role that is initially selected for a particular space, go to the corresponding [**space settings**](/docs/foundry/platform-security-management/manage-orgs-and-spaces/) and change the Project default roles.

Select **Create** to enter your new Project dashboard.

## [](#add-documentation)Add documentation

You can add documentation to any folder by dragging and dropping a Markdown file named `README.md` into the folder, or selecting **Add description** from the folder’s Actions menu. [Standard Markdown ↗](https://daringfireball.net/projects/markdown/syntax) is supported, with some security-related restrictions:

*   Inline HTML is disabled.
*   Unless otherwise configured, only image files uploaded to Foundry will be rendered. Markdown for Foundry-hosted images is as follows: `![Alt text](link to image in Foundry)`.

Links to Foundry resources are also supported. Use the following syntax to have the description automatically add links with icon and file name inferred: `[optional link text](rid)`.

Existing `.md` files in a Project will not automatically convert to be rendered in place, even if they are correctly named `README.md`. Downloading the existing `README.md`, deleting it from the folder, and re-uploading it will make it display.

[←

PREVIOUSQuicksearch

](/docs/foundry/compass/quicksearch/)

[

NEXTTags

→](/docs/foundry/compass/tags/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
