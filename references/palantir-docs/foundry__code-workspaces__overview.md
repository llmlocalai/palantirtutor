<!-- source: https://www.palantir.com/docs/foundry/code-workspaces/overview/ | fetched: 2026-12-11 -->
# [](#code-workspaces)Code Workspaces

Code Workspaces brings the JupyterLab®, RStudio® Workbench, and VS Code third-party IDEs to Palantir Foundry, enabling users to boost their productivity and accelerate their data science and statistics workflows by using their preferred tools on the high-quality data of the Foundry Ontology. Code Workspaces containers are natively integrated with the rest of the Foundry ecosystem to combine familiar IDEs with the benefits of the Foundry platform, such as data security, branching, build scheduling, and resource management.

Code Workspaces gives platform administrators an easily-deployed, fully-managed, secure, and production-ready way to provide JupyterLab®, RStudio® Workbench, and VS Code to users with Foundry’s data governance and compliance with FedRAMP, GxP, and other standards built-in. With Code Workspaces, users can securely connect to existing internal systems and build analyses, transforms, models, applications, or entire workflows on data with Foundry’s access controls and data permissioning.

## [](#key-features)Key features

Key features of Code Workspaces include:

*   **Security:** Code Workspaces is built on the core components of [Foundry security](/docs/foundry/security/overview/) that underpin the platform as a whole, like permissions and granular access controls. This provides Foundry’s security model to the third-party IDEs available in Code Workspaces. For example, restricting access to a dataset in Foundry will restrict it for Code Workspaces IDEs as well, ensuring consistent permissions across tools.
    
*   **Customizable environments:** Code Workspaces allows users to define custom environment profiles and increase or decrease the compute resources of their workspace as desired.
    
*   **Git workflow support:** Code Workspaces are backed by the [Code Repositories](/docs/foundry/code-repositories/overview/) infrastructure, which provides industry-standard version control features like branching, merging, and commit history. These features enable multiple users to operate in the same workspace more easily and safely.
    
*   **Code viewer:** The [code viewer](/docs/foundry/code-workspaces/code-viewer/) provides a read-only interface for browsing, searching, comparing, and sharing the committed state of a repository without starting an editor workspace.
    
*   **Applications:** Code Workspaces currently supports [Dash ↗](https://plotly.com/dash/) and [Streamlit ↗](https://streamlit.io/) for Python applications and [Shiny® ↗](https://shiny.rstudio.com/) for R applications. Users can create application workflows directly in Code Workspaces with Foundry’s version control, branching, and data governance features built-in.
    
*   **Model integration:** Users can create model assets from within a Code Workspace and track these assets with [modeling objectives](/docs/foundry/model-integration/objectives/). Multiple models can be created from the same workspace.
    
*   **Transforms/build integration:** Code Workspaces serves as a development environment for transforms. Logic written in Code Workspaces can be published as data transformation pipelines and integrates with Foundry's [data integration](/docs/foundry/data-integration/overview/) toolkit, including builds, schedules, data lineage, and health checks. Code Workspaces supports both R transforms and Python/Jupyter® transforms.
    
*   **AIP-assisted coding:** JupyterLab® and RStudio® Code Workspaces include an AIP agent in the workspace sidebar that connects to [supported AIP LLMs](/docs/foundry/aip/supported-llms/). The agent can generate and explain code, analyze data, automate repetitive tasks such as library installation and data cleaning, and help you build Dash and Streamlit applications. This feature is available when [AIP is enabled](/docs/foundry/aip/enable-aip-features/).
    
*   **External systems integration via sources:** Sources let you interact securely with external systems and manage secrets, egress, and export controls for interactive workflows and published applications. Learn more in [Interact with external systems](/docs/foundry/code-workspaces/external-systems/).
    

## [](#when-to-use-code-workspaces)When to use Code Workspaces

Foundry has a variety of applications you can use for analytical or coding purposes. For example, if you are an analyst, you may be best served by Contour, Foundry’s point-and-click low-code interface for dataset analysis.

If you need to write large-scale data pipelines, set up data connections, or work with streaming data, other Foundry tools have more functionality than Code Workspaces; for these use cases, we recommend using [Pipeline Builder](/docs/foundry/pipeline-builder/overview/), [Data Connection](/docs/foundry/data-connection/overview/), and [Foundry Streaming](/docs/foundry/building-pipelines/streaming-overview/), respectively.

Specifically, Code Workspaces runs on a single node, while other Foundry applications leverage a Spark infrastructure. Thus, we recommend that users performing large-scale data transformations choose [Pipeline Builder](/docs/foundry/pipeline-builder/overview/) or [Code Repositories](/docs/foundry/code-repositories/overview/) instead of Code Workspaces.

Use Code Workspaces to develop code in VS Code, JupyterLab®, or RStudio® Workbench with Foundry data and services. Use [the code viewer](/docs/foundry/code-workspaces/code-viewer/) to inspect or share committed repository code without starting an editor workspace.

![Browse files and view committed code in the code viewer.](/docs/resources/foundry/code-workspaces/code-viewer-browse.png)

## [](#learn-more)Learn more

Code Workspaces currently supports three environments: [JupyterLab®](/docs/foundry/code-workspaces/jupyterlab/), [RStudio®](/docs/foundry/code-workspaces/rstudio/), and [VS Code](/docs/foundry/vs-code/overview/).

More information about Code Workspaces can be found in the [FAQ](/docs/foundry/code-workspaces/code-workspaces-faq/).

[Get started using Code Workspaces with this tutorial.](/docs/foundry/code-workspaces/getting-started/)

* * *

_RStudio® and Shiny® are trademarks of Posit™._

_Jupyter®, JupyterLab®, and the Jupyter® logos are trademarks or registered trademarks of NumFOCUS._

All third-party trademarks (including logos and icons) referenced remain the property of their respective owners. No affiliation or endorsement is implied.

[←

PREVIOUSCustom application building / Custom Endpoints / Use custom endpoints in your applications

](/docs/foundry/custom-endpoints/use-custom-endpoints/)

[

NEXTCode viewer

→](/docs/foundry/code-workspaces/code-viewer/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
