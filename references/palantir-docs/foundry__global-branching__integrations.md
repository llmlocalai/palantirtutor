<!-- source: https://www.palantir.com/docs/foundry/global-branching/integrations/ | fetched: 2026-12-11 -->
# [](#integrations)Integrations

Global Branching integrates with applications across the platform, enabling isolated development workflows for a wide range of resources. While the Global Branching application provides a unified experience across the Palantir platform for common operations like adding resources, rebasing, and merging, the details vary depending on which Foundry application you are working in.

The documentation below covers application-specific details for working with branches, including how to add and modify resources, cross-application compatibility, rebase behavior, and any known limitations.

## [](#application-specific-documentation)Application-specific documentation

Application

Documentation

Workshop

[Branching Workshop modules](/docs/foundry/workshop/branching-integration/)

Developer Console and Ontology SDK

[Branching Developer Console applications](/docs/foundry/developer-console/branching-integration/)

AIP Logic

[Branching AIP Logic](/docs/foundry/logic/branching-logic/)

Automate

[Branching automations](/docs/foundry/automate/branching-automations/)

Direct model deployments

[Branching direct model deployments](/docs/foundry/manage-models/branching-direct-model-deployments/)

TypeScript v1, v2, and Python functions

[Branching functions](/docs/foundry/functions/branching-functions/)

Ontology

[Branching the ontology](/docs/foundry/ontologies/branching-ontology/)

Ontology Actions

[Branching action types](/docs/foundry/action-types/branching-action-types/)

Ontology Materializations

[Materializations](/docs/foundry/object-edits/materializations/#branching)

Object Views

[Branching object views](/docs/foundry/object-views/branching-object-views/)

Code Repositories

[Branching code repositories](/docs/foundry/code-repositories/navigation/#branch-options)

VS Code workspaces

[Global Branching in VS Code workspaces](/docs/foundry/vs-code/global-branching/)

Pipeline Builder

[Global and Pipeline Builder branches](/docs/foundry/pipeline-builder/branches-overview/)

Model Studio

[Branching Model Studio](/docs/foundry/model-studio/branching/)

Restricted Views

[Branching restricted views](/docs/foundry/security/branching-restricted-views/)

Data Lineage

[Branching data lineage](/docs/foundry/data-lineage/branching-data-lineage/)

Workflow Lineage

[Branching Workflow Lineage](/docs/foundry/workflow-lineage/branching-workflow-lineage/)

Insight

[Branching in Insight](/docs/foundry/insight/branching-insight/)

## [](#notable-limitations)Notable limitations

Not all resource types are yet supported in Global Branching; support for more resource types is in development. To note in particular:

*   **TypeScript v2 and Python functions:** TypeScript v2 and Python functions support Global Branching when using a [local Ontology SDK](/docs/foundry/functions/local-sdks/). Repositories without a local SDK can reference a specific version of a function on a branch but cannot modify function code against branched schemas.
*   **Developer Console and Ontology SDK:** The [Developer Console branching integration](/docs/foundry/developer-console/branching-integration/#limitations) supports only TypeScript SDKs installed with npm in applications that use Vite `6`, `7`, or `8`.

[←

PREVIOUSCore concepts

](/docs/foundry/global-branching/core-concepts/)

[

NEXTBranch security

→](/docs/foundry/global-branching/branch-security/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
