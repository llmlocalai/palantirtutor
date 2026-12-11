<!-- source: https://www.palantir.com/docs/foundry/ontology-manager/migrate-to-project-based-permissions/ | fetched: 2026-12-11 -->
# [](#migrate-to-project-based-permissions)Migrate to project-based permissions

Ontology resources, including object types, action types, link types, interfaces, and shared properties, can be saved within specific projects and automatically inherit permissions from those projects. Object and link instance permissions remain dependent on the backing datasource location. Once migrated permissions to view, edit, and manage ontology resources are managed through [Compass](/docs/foundry/compass/overview/), the Palantir platform's filesystem. [Project-based permissions](/docs/foundry/object-permissioning/ontology-permissions/) replaces the previous ontology roles and datasource-derived permissions models. This is the same permission model used for all other resource types.

You can migrate your existing ontology resources to [project-based permissions](/docs/foundry/object-permissioning/ontology-permissions/) using our migration tool. This tool suggests the placement of ontology resources into appropriate projects while ensuring they receive the correct permissions.

This migration affects only ontology resource permissions (the schema). Object and link instance permissions (the data) remain based on the backing datasource location.

To turn on project-permissioning for new ontology resources, ontology owners can navigate to the **Ontology configuration** tab in Ontology Manager and toggle on **Require new ontology resources be saved in a project**. Once enabled, users will be prompted to choose a save location when creating new ontology resources.

![The Require new ontology resources be saved in a project toggle in the Ontology configuration tab.](/docs/resources/foundry/ontology-manager/ontology-configuration-turn-on-project-permissions.png)

## [](#limitations)Limitations

Before starting, be aware of the following limitations:

*   Ontology resource names must conform to Compass conventions.
    *   Each ontology resource must have a unique name. If duplicate names exist, the system appends (1) to ensure unique paths.
    *   Example: `common/utility-room` is invalid because forward slashes ("/") are not allowed
*   An Ontology's resources must be saved in a project within the same space as the ontology itself.

## [](#approaches-to-migration)Approaches to migration

Before starting the migration, consider how you want to organize your ontology resources:

*   **Save ontology resources in use case projects:** Grant permissions to view, edit, and manage the entire use case in one place.
*   **Save ontology resources in a dedicated project:** Create one or more separate projects specifically for ontology resources. Grant broad access to these projects to make ontology resources viewable to everyone who needs them.
*   **Save ontology resources alongside datasources:** Keeping ontology resources next to their corresponding datasources ensures consistent permissions across resources and instances. This approach works well when users can access all instances of an object type. Avoid this approach if you restrict object visibility with [object security policies](/docs/foundry/object-permissioning/object-security-policies/), because users with access to the project would also gain access to the backing datasource.
*   **Hybrid approach:** Save core ontology resources into a single project that everyone has permissions to view. Save use-case-specific resources in use-case-specific projects. Save object types whose instances all users should see next to their backing datasources.

## [](#use-the-migration-assistant-recommended)Use the migration assistant (recommended)

The migration assistant helps you quickly identify suitable projects and locations for your ontology resources.

**To access the migration assistant:** Select your ontology, navigate to the **Ontology configuration** page, and select **Proceed to migration** under the **Migrations** section.

![Navigate to the Ontology configuration page, then use the "Proceed to migration" option.](/docs/resources/foundry/ontology-manager/proceed-to-migration.png)

Strong recommendations for where to move resources are preselected to accelerate your workflow, while weaker suggestions remain unselected for your review. After confirming your selections, proceed with the migration. Before finalizing, you can create necessary imports or cancel the operation.

![The migration assistant preselects strong recommendations for your review.](/docs/resources/foundry/ontology-manager/migration-assistant-recommendations.png)

These recommendations help you make faster, more informed decisions about resource placement. If no recommendations are available, you can manually select locations in the **Individual resources** tab of the migration assistant.

![Manually select locations to migrate individual resources.](/docs/resources/foundry/ontology-manager/migration-assistant-individual-resources.png)

The **Permission changes** column in the migration assistant shows how permissions change when you migrate each resource, helping you understand the impact of your migration decisions.

![The permission changes column shows the permission changes that will occur when you migrate a resource.](/docs/resources/foundry/ontology-manager/migration-assistant-permission-changes.png)

## [](#migrate-resources-directly)Migrate resources directly

You can also migrate resources without using the assistant, which is useful when you know exactly where resources should go or want to migrate specific resources quickly.

*   **Bulk migrate multiple resources:** Select your ontology, then choose a resource type from the **Resources** section in the left sidebar. Select the items to migrate, then use the dropdown menu to select **Project permission migration**.  
      
    ![Migrate resources in bulk by selecting the resources and then using the option in the dropdown menu.](/docs/resources/foundry/ontology-manager/project-based-perm-bulk-res-migration.png)  
      
    
*   **Migrate an individual resource:** Open an ontology resource and use the **Actions** dropdown menu on the **Overview** page to select **Project permission migration**.  
      
    ![Migrate an individual resource using the dropdown menu.](/docs/resources/foundry/ontology-manager/project-based-perm-individual-res-migration.png)
    

[←

PREVIOUSViewing usage

](/docs/foundry/ontology-manager/view-usage/)

[

NEXTOntology roles migration \[Legacy\]

→](/docs/foundry/ontology-manager/ontology-roles-migration/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
