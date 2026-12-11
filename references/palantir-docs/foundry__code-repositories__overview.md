<!-- source: https://www.palantir.com/docs/foundry/code-repositories/overview/ | fetched: 2026-12-11 -->
# [](#code-repositories)Code Repositories

**Code Repositories** provides a web-based integrated development environment (IDE) for writing and collaborating on production-ready code in Foundry. The application provides a user-friendly way to interact with the underlying Git repository, and provides a range of additional features:

*   All common Git version control tasks, including branching, committing, and tagging releases can be performed through the web UI
*   Repositories have integrated support for code review and collaboration through _pull requests_, including support for highly configurable permissions to ensure the codebase is high-quality
*   Every repository type includes integrated features to aid with the code authoring experience, including IntelliSense, code linting and error checking, and rich help dialogs

![code repositories transforms](/docs/resources/foundry/code-repositories/code-repos-transforms.png)

To edit and manage your code in a familiar IDE, use [VS Code workspaces](/docs/foundry/vs-code/overview/) or the [Palantir extension for Visual Studio Code](/docs/foundry/palantir-extension-for-visual-studio-code/overview/). To browse and share committed code without opening an editor, use [the code viewer](/docs/foundry/code-workspaces/code-viewer/) in Code Workspaces.

## [](#repository-types)Repository types

Code Repositories support creating repositories of many types. The most common repository types are described below.

*   **Transforms** repositories support authoring data transformation logic, and include features to enable previewing and debugging transforms. Supported languages include [Python](/docs/foundry/transforms-python/overview/), [Java](/docs/foundry/transforms-java/overview/), and [SQL](/docs/foundry/transforms-sql/overview/)
*   [**Functions**](/docs/foundry/functions/overview/) repositories enable writing business logic that can be executed with low latency in an operational context, and include native support for accessing data from the Foundry [Ontology](/docs/foundry/ontology/overview/). The Code Repositories environment supports autocomplete based on Ontology data types, and enables code authors to preview Functions while authoring them. Functions can be written in [TypeScript](/docs/foundry/functions/types-reference/) or [Python](/docs/foundry/functions/python-getting-started/).
*   **Model development** is supported in Code Repositories. [Learn more about how to develop models in Code Repositories.](/docs/foundry/integrate-models/model-asset-code-repositories/)

## [](#clone-a-repository-locally)Clone a repository locally

You can clone a Foundry code repository over HTTPS with Git if you have read access to the repository.

In the repository header, open the dropdown menu next to **Code Repositories** and select **Work locally**.

![The Code Repositories dropdown shows the Work locally option.](/docs/resources/foundry/code-repositories/work-locally-dropdown.png)

In the **Work locally** dialog, expand **Clone repository** under **Alternative development resources** and select the copy icon to the right of the Git remote URL.

![The Clone repository section shows the Git remote URL and a copy icon on the right.](/docs/resources/foundry/code-repositories/clone-repository-dialog.png)

Alternatively, construct the remote URL using your Foundry hostname and the repository resource identifier (RID). To set the local directory name, pass it as the second argument to `git clone`.

Copied!

`1`
`git clone "https://<foundry-hostname>/stemma/git/<repository-rid>" my-repository`

When Git prompts you for credentials, enter your Foundry username and use your authentication token as the password. Entering the token at the prompt keeps it out of your shell history and the saved remote URL.

[←

PREVIOUSPipeline Builder Transforms / Window

](/docs/foundry/pb-functions-transform/windowV1/)

[

NEXTPython transforms \[Legacy\]

→](/docs/foundry/code-repositories/legacy-editing/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
