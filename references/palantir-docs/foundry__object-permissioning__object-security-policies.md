<!-- source: https://www.palantir.com/docs/foundry/object-permissioning/object-security-policies/ | fetched: 2026-12-12 -->
# [](#object-and-property-security-policies)Object and property security policies

Object security policies allow you to configure view permissions on an object instance by configuring security policies on the object type, independently of the permissions on the backing data source. These are used to achieve _row-level security_.

The visibility of specific properties can be guarded using additional _property security policies_. These are identical to object security policies, except they only apply to a selection of properties. These are used to achieve _column-level security_.

By default, object security policies are applied to all properties. When a property security policy includes a property, the user must pass both the object security policy and the property security policy to view the property value. The combination of object and property security policies is used to achieve _cell-level security_. If a user does not pass the object security policy, the object instance will not be viewable to that user. If they pass the object security policy but do not pass the property security policy, they will see a _null_ value in place of the property value.

Read-time enforcement only

Object and property security policies filter what a user can read. Users can never read object instances or property values they are not authorized to see. These controls do not extend to downstream outputs or exports. To keep data protected as it flows downstream, pair these controls with a [marking](/docs/foundry/security/markings/) or [Classification-based Access Control](/docs/foundry/security/classification-based-access-controls/). For the full model, see [Access control propagation](/docs/foundry/security/access-control-propagation/).

## [](#configure-object-and-property-security-policies)Configure object and property security policies

Access to an object instance and its properties is determined by the following conditions:

*   `Viewer` access to the object type.
*   Passing a granular policy, if configured.
*   Passing any [marking](/docs/foundry/security/markings/), [organization](/docs/foundry/security/orgs-and-spaces/#organizations), or [classification](/docs/foundry/security/classification-based-access-controls/) checks.

When an object or property security policy is configured, users do not need `Viewer` permissions to the object type's backing data sources to view object instances.

If your enrollment uses the legacy [datasource-derived permissions model](/docs/foundry/object-permissioning/ontology-permissions-legacy/#datasource-derived-permissions), users still require `Viewer` permissions on the backing data source to view the object type and its instances. This requirement applies even when an object security policy is configured. Because datasource-derived permissions defeat the decoupling that object security policies provide, we recommend [migrating to project-based permissions](/docs/foundry/object-permissioning/ontology-permissions/) before configuring object security policies.

Download permissions are evaluated separately from the view permissions described above. When an object type is secured with a security policy, the location of the object type determines whether the platform checks download permissions on the object type or on the backing data source, as described in [permissions to download object data](#permissions-to-download-object-data).

Consider an example where a `Passenger` object type has the properties `User ID`, `Flight Number`, `Seat Assignment`, `Name`, `Address`, and `Phone Number`. Some passengers are VIPs, whose information can only be seen by users who have access to a `VIP` marking. Additionally, some properties, such as `Name`, `Address`, and `Phone Number`, should be visible only to users who have the `PII` marking, and are authorized to view personally identifiable information. Since the backing dataset consists of sensitive data, it should be marked with `PII` and `VIP`. However, users without sensitive markings should still be able to access a passenger’s flight details.

The following steps can be taken to secure the `Passenger` object type using object security policies.

1.  Navigate to the **Security** tab of the object type.  
      
    ![The 'Security' tab for an object type in Ontology Manager.](/docs/resources/foundry/object-permissioning/osp-navigate-security-tab.png?width=500)  
      
    
2.  Select **Create** under the **Security policies** section to override data source policies with object security policies.  
      
    ![The "Create" option under the "Security policies" section.](/docs/resources/foundry/object-permissioning/osp-override-datasource-policy.png)  
      
    
3.  Create the object security policy that edits view permissions for object instances. You have the option to add a granular policy and edit the organization and markings.  
      
    ![The object security policy overview.](/docs/resources/foundry/object-permissioning/osp-permissions-ui-overview.png)  
      
    
4.  In the **Markings** configuration, stop inheriting the `PII` and `VIP` markings so that users without those markings can see object instances.  
      
    ![Markings listed under access requirements with the option to start and stop inheriting markings.](/docs/resources/foundry/object-permissioning/osp-stop-inheriting-markings.png)  
      
    
5.  Add a **Granular policy** to limit access to VIPs. The `VIP` marking is added as a [mandatory control property](/docs/foundry/object-link-types/mandatory-control-properties/). Every row has a set of markings in the mandatory control property that need to be satisfied by a user to access that object instance.  
      
    ![The "Compose granular policy" view, with the option to add a condition on the VIP mandatory control property.](/docs/resources/foundry/object-permissioning/osp-add-granular-policy.png)  
      
    

Avoid using `NOT` conditions with group, marking, or organization memberships. Using a `NOT` condition in these circumstances is a misconfiguration. The platform supports scoped tokens, which carry only a subset of a user's permissions. These tokens may lack the attribute the `NOT` condition checks against, causing the condition to pass and grant more access than intended.

6.  This creates the object security policy. Now, we need to secure the `PII` properties with the `PII` marking. We can do this by adding a property security policy.  
      
    ![The option to add a property security policy in the "Security policies" section.](/docs/resources/foundry/object-permissioning/osp-add-property-security-policy.png)  
      
    
7.  Select the properties that need to be secured and give the policy a name. Then, add the `PII` marking in the **Manage markings** setting. The configuration settings for property security policies are identical to object security policies.  
      
    ![The property security policy overview with the policy name and properties.](/docs/resources/foundry/object-permissioning/osp-select-properties-for-policy.png)  
      
    Select **Manage markings** for the property security policy and add the `PII` marking.  
      
    ![The "Access requirements" section listing inherited markings.](/docs/resources/foundry/object-permissioning/osp-add-marking-property-security-policy.png)  
      
    
8.  This will create the property security policy. The properties included in the policy are now secured by the object security policy and the new property security policy. Properties not included in any property security policy will still be secured by the object security policy.  
      
    ![The properties covered by the object security policy.](/docs/resources/foundry/object-permissioning/osp-object-security-policy-properties.png)  
      
    ![The properties covered by the property security policy.](/docs/resources/foundry/object-permissioning/osp-property-security-policy-properties.png)  
      
    

### [](#permissions-to-edit-security-policies)Permissions to edit security policies

To create or edit an object or property security policy, you must be an **Owner** of the object type. If your enrollment uses [project-based permissions](/docs/foundry/object-permissioning/ontology-permissions/), this means you must hold the `Owner` role on the project that contains the object type.

If your enrollment uses the legacy [datasource-derived permissions model](/docs/foundry/object-permissioning/ontology-permissions-legacy/#datasource-derived-permissions), this means you must be an `Owner` on the Ontology. Once security policies are configured on an object type, adding or removing properties also requires `Owner` on the Ontology. This makes many common workflows highly restrictive, and is a further reason we recommend [migrating to project-based permissions](/docs/foundry/object-permissioning/ontology-permissions/) before configuring object security policies.

### [](#permissions-to-download-object-data)Permissions to download object data

When an object type is secured with an object or property security policy, the location of the object type determines where the platform checks download permissions:

*   **Object types saved in a [project](/docs/foundry/object-permissioning/ontology-permissions/):** The platform checks download permissions on the object type.
*   **Object types using [ontology roles](/docs/foundry/object-permissioning/ontology-permissions-legacy/#ontology-roles) or [datasource-derived permissions](/docs/foundry/object-permissioning/ontology-permissions-legacy/#datasource-derived-permissions):** The platform checks download permissions on the backing data source.

### [](#property-security-policy-restrictions)Property security policy restrictions

The following restrictions apply when configuring one or more property security policies:

*   An object security policy must already be configured.
*   The primary key property cannot be a member of any property security policy.
*   A non-primary key property can be a member of at most one property security policy.

## [](#configure-access-to-object-types)Configure access to object types

Access to object types can be configured in the [ontology metadata permissions](/docs/foundry/object-permissioning/ontology-permissions/). The user needs to be able to [view the object type definition and instances](/docs/foundry/object-permissioning/ontology-permissions/#viewing-object-types-and-object-instances).

## [](#configure-a-granular-policy)Configure a granular policy

[Learn more about configuring granular policies for row-level security](/docs/foundry/platform-security-management/manage-granular-policies/).

Granular policies have a maximum total comparison weight of 10,000.

### [](#granular-policy-limits-for-property-security-policies)Granular policy limits for property security policies

The 10,000 comparison weight limit applies to the object security policy on its own. It also applies to each combination of the object security policy and a single property security policy. For each property security policy, add its granular policy's [comparison weight](/docs/foundry/platform-security-management/manage-granular-policies/#policy-limitations) to the object security policy's granular policy weight. This combined weight must not exceed 10,000.

For example, in the `Passenger` object type, keep the object security policy that controls access to VIP passengers and configure two property security policies: `Flight details` and `Contact details`. In this example, flight details are now also restricted to authorized airline staff. Keep the `PII` marking on `Contact details` to protect `Name`, `Address`, and `Phone Number`. Suppose you also configure granular conditions on each property security policy, with the following comparison weights:

Security policy

Properties

Granular policy weight

Weight checked against the 10,000 limit

Object security policy

`User ID` (primary key); also applies to all other properties

3,000

3,000

`Flight details` property security policy

`Flight Number`, `Seat Assignment`

5,000

3,000 + 5,000 = 8,000

`Contact details` property security policy

`Name`, `Address`, `Phone Number`

6,000

3,000 + 6,000 = 9,000

Each property security policy combines only with the object security policy, giving a combined weight of 8,000 for `Flight details` and 9,000 for `Contact details`. The `Flight details` policy's weight does not contribute to the `Contact details` policy's combined weight, or vice versa.

The object security policy still applies to every property, including properties covered by a property security policy. You do not need to repeat its granular conditions in each property security policy.

### [](#compare-user-markings-to-constant-markings)Compare user markings to constant markings

Constant marking conditions may not be available on your enrollment yet. Contact Palantir Support to request access.

A granular policy can require users to satisfy a constant set of markings that you specify in the policy, rather than markings stored in a [mandatory control property](/docs/foundry/object-link-types/mandatory-control-properties/). You do not need to add a property that repeats the same markings on every row, or backfill that property for existing edits.

Constant marking conditions are intended for use within an **Any** (`OR`) group, where satisfying the markings is one of several ways to gain access. If users must satisfy the markings to view every object instance or every value of selected properties, do not use a constant marking condition. Instead, add the markings directly to the object or property security policy in the **Markings** or **Classification** configuration, as appropriate.

For example, consider an `Employee` object type where employees can view their own object instance, and users with the `PII` marking can view all object instances. You can configure the following granular policy:

*   **Any** (`OR`) of the following conditions:
    *   The current user's **User ID** equals the `Employee ID` property.
    *   The current user's markings satisfy the constant marking `PII`.

To add a constant marking condition, select the current user's markings on the left side of a condition. Then, select **Constant value** under **Compare against** and choose the markings that users must satisfy.

The following restrictions apply to constant marking conditions:

*   Only mandatory markings are supported. Classification-based (CBAC) markings cannot be used as constant values.
*   A constant marking condition must reference at least one marking.
*   Constant marking conditions cannot be used inside a `NOT` condition.

Constant markings are also applied to [materialized data](#materializations-with-object-security-policies) from the object type.

For an `AND` requirement, combine a granular policy with a marking or classification on the security policy itself. For example, suppose users can view the `content` property of a `Document` object only if they belong to the group specified by the `Document reviewers` property **and** satisfy the `MS//MNF` classification. Create or edit a property security policy that covers `content`, then configure both requirements:

1.  Add a **Granular policy** condition requiring the current user's **Group IDs** to intersect the group ID stored in the `Document reviewers` property.
2.  Under **Classification**, select **Manage** and apply `MS//MNF` directly to the property security policy.

Both checks must pass to view `content`. The user must also satisfy the object security policy and object type permissions. This property security policy applies only to the properties you select. You do not need a property containing the same classification on every row.

## [](#configure-mandatory-controls)Configure mandatory controls

By default, an object security policy will inherit all mandatory controls from its data sources. These include [markings](/docs/foundry/security/markings/), [organizations](/docs/foundry/security/orgs-and-spaces/#organizations), and [classifications](/docs/foundry/security/classification-based-access-controls/).

The object security policy can then be further customized to add new mandatory controls and remove inherited mandatory controls that are no longer necessary.

## [](#materializations-with-object-security-policies)Materializations with object security policies

Object security policies also determine the permissions for viewing [materialized](/docs/foundry/object-edits/materializations/) data in the object type.

Currently, object types with object security policies can only be materialized to Foundry datasets. The most restrictive permissions are applied to materialized data. This includes the following:

*   All markings from the backing data sources.
*   Additional markings applied on object or property security policies.
*   Markings from all mandatory control properties used in the granular policies of all object and property security policies.
*   Constant markings used in the granular policies of all object and property security policies. These markings are applied to materialized data even when the constant marking condition is part of an **Any** (`OR`) group, so users must satisfy every constant marking to view the materialized data.

Transactions on materialized datasets are secured by the security policies generated at the time of the materialized dataset build. When users add or remove a marking in their object or property security policies, the marking will only be reflected in the transactions committed at the time that the marking is present. Transactions are committed when the materialization is [scheduled to build](/docs/foundry/object-edits/materializations/#build-schedules-in-writeback-and-materialized-datasets), which is configured by the user. After adding a marking to an object or property security policy, make sure to do the following:

*   Build the materialization dataset if the markings need to propagate to the materialization dataset immediately.
*   Mark the materialization or backing dataset with the marking to secure all historical transactions on the materialization dataset.

## [](#test-object-security-policies)Test object security policies

When configuring object security policies, you can test a specific user's ability to view the properties of an indexed object type based on your unsaved object security policy. You can also edit the values of properties referenced in granular policies to test hypothetical object instances and determine if your policy is correctly configured. Select **Test policies** from the **Security policies** section to launch the **Test security policies** modal.

![Entry point to test object security policies.](/docs/resources/foundry/object-permissioning/osp-testing-entry-point.png)

In the **Test security policies** modal, use the **Configure test** panel to select a **User** whose visibility access you wish to test on a given **Object**. The **Results** section indicates which properties on the object the user can view based on the current security policy configuration.

![The security policy testing dialog, where you can test a user's visibility and edit property values for hypothetical object instances.](/docs/resources/foundry/object-permissioning/osp-testing-dialog.png)

### [](#current-object-security-policy-testing-limitations)Current object security policy testing limitations

*   You cannot test [derived property](/docs/foundry/ontology/derived-properties/) visibility, as this also relies on the user's visibility on the derived property's source object.
*   If you are neither a member nor administrator of an organization that is referenced in the security policy, then guest memberships and secondary organizations will not be taken into account during testing. Foundry indicates this by displaying a warning callout that enumerates the organizations you do not have permissions on.

## [](#migrate-from-restricted-views-to-object-security-policies)Migrate from restricted views to object security policies

Object security policies are recommended over [restricted views](/docs/foundry/security/restricted-views/) for most use cases built on the Ontology. They provide unified cell-level security, near-instantaneous policy updates, and support for streaming and branching. [Learn more about the benefits of object and property security policies.](/docs/foundry/object-permissioning/managing-object-security/#benefits-of-object-and-property-security-policies)

If you previously set up object types backed by restricted views and want to migrate to object security policies, you can use the migration tool described below. [Learn more about object and property policies versus data source policies.](/docs/foundry/object-permissioning/managing-object-security/#object-and-property-policies-vs-data-source-policies)

You can migrate an object type's data source from a restricted view to the backing dataset of the restricted view, secured by object security policies, using the migration tool in the **Security** tab. The tool configures security policies to match the policies defined on the restricted view.

![The entry point for migrating from restricted views to object security policies in the Security tab.](/docs/resources/foundry/object-permissioning/rv-to-psg-migration-entry-point.png)

### [](#limitations)Limitations

The migration tool does not support the following restricted view configurations:

*   Object types with multiple data sources (MDOs).
*   Object types with multiple materializations or a single restricted view materialization.
*   Restricted views with [granular policies](/docs/foundry/platform-security-management/manage-granular-policies/) that use unsupported comparison operators, including greater than, greater than or equal, less than, and less than or equal.
*   Restricted views with granular policies that reference numeric constant values, such as integer, long, or double.
*   Restricted views with granular policies that reference authorized group IDs, organization marking IDs, or static marking IDs as user properties. Consider using a [mandatory control property](/docs/foundry/object-link-types/mandatory-control-properties/) to achieve equivalent security.

### [](#preserve-discretionary-security)Preserve discretionary security

To preserve project viewing constraints on the data (security configurations inherited from the project the restricted view is in), you can move the object type into the same project as the restricted view using the migration tool.

![The restricted view to object security policy migration tool.](/docs/resources/foundry/object-permissioning/rv-to-psg-migration-tool.png)

[←

PREVIOUSMulti-datasource object types (MDOs)

](/docs/foundry/object-permissioning/multi-datasource-objects/)

[

NEXTIndexing / Overview

→](/docs/foundry/object-indexing/overview/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
