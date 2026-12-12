<!-- source: https://www.palantir.com/docs/foundry/security/markings/ | fetched: 2026-12-12 -->
# [](#markings)Markings

**Markings** provide an additional level of access control for files, folders, and Projects within Foundry. Markings define eligibility criteria that restrict visibility and actions to users who meet those criteria. To access a resource, a user must be a member of all markings applied to a resource to access it. Platform administrators typically manage markings within an organization.

Access to a marking is binary (all-or-nothing). Regardless of [role](/docs/foundry/security/projects-and-roles/#roles), a user cannot access a file in any way unless the user satisfies all marking requirements.

Markings are intended to allow data protection officers to centrally manage and audit exactly who can access any given category of data. A common use case for markings is restricting access to personally identifiable information (PII). For example, you might have a group of users who are only eligible to access sensitive PII data after completing a series of trainings. A platform administrator could create a `PII` marking and apply it to the sensitive datasets. This marking ensures that access to PII is restricted to the appropriate users and cannot be shared beyond that group.

A privacy best practice is to combine markings with resource permissions so access reflects both eligibility and a user's need to work with the resource. This least-privilege approach limits unnecessary exposure while allowing policy restrictions to propagate with derived data; review [privacy and civil liberties in practice](/docs/foundry/privacy-civil-liberties/pcl-in-practice/) for related guidance.

Markings are a mandatory control, while roles are a discretionary control. Mandatory controls _restrict_ access by requiring a user to have a particular marking to access data. The Expand Access permission on the marking itself, a centrally managed permission, is required to remove a marking. For example, a user might have the Owner role on a dataset marked with the `PII` marking. The Owner role does not allow them to remove the marking unless they also have the marking's Expand Access permission. In contrast, discretionary controls _expand_ access and are granted through data sharing workflows without centralized restrictions. For example, any user with the Owner role on a resource can grant the Owner role to another user or group.

A user must be a member of all the markings on a file, folder, or Project to have access, since markings are conjunctive (boolean `AND`).

### [](#inheritance)Inheritance

Markings are **inherited** along both the file hierarchy and direct dependencies and propagate through transform and analysis logic. All resources derived from a marked file, folder, or Project will assume a marking unless the marking is explicitly removed. Unlike role-based access, which is based on where data lives in the platform, markings travel with the data. A file may inherit a marking in two ways: via the [file hierarchy](#file-hierarchy) and/or via [data dependencies](#data-dependency).

#### [](#file-hierarchy)File hierarchy

A file may inherit a marking via a containing Project or folder. If a Project or folder has a marking, every file or folder within it inherits the marking. This means that restricting access to a Project or folder always restricts access to everything inside it.

![markings-project](/docs/resources/foundry/security/markings-project.png)

![markings-folder](/docs/resources/foundry/security/markings-folder.png)

The following screenshot shows a `PII` marking on a notional dataset that is inherited along the file hierarchy.

![marking-file-inheritance](/docs/resources/foundry/security/marking-file-inheritance.png)

#### [](#data-dependency)Data dependency

Restricting access to a dataset always restricts access to any data derived from it. This is because a dataset file may inherit a marking from a dataset it depends on, like an upstream dataset. If a dataset has a file marking, every dataset that depends on it inherits that marking and the inherited marking is known as a data marking.

![markings-dataset](/docs/resources/foundry/security/markings-dataset.png)

The following screenshot shows a `PII` marking on a notional dataset that is inherited along a data dependency.

![markings-requirements](/docs/resources/foundry/security/markings-0.png)

A user may fulfill file access requirements without meeting the data access requirements inherited from upstream datasets. In this scenario, the user can detect the presence of the derived dataset and view the file metadata, but cannot access the data within the file dataset, as demonstrated in the screenshot below. This is different from when a user cannot discover a resource because they do not meet the file marking requirements.

![Error message indicating no access to a marking.](/docs/resources/foundry/security/markings-data-missing.png)

Applying a marking is considered a sensitive action, since the marking will **immediately** be inherited along all file and data dependencies. This could unintentionally lock out other users downstream. Review how to [apply markings](/docs/foundry/platform-security-management/manage-markings/#apply-markings) safely before using them.

Similarly, removing a marking is considered a sensitive action. You can remove a marking from the file, folder, or Project where it was originally applied, which will **immediately** remove the marking from downstream files and data dependencies. Alternatively, a marking can be removed in a transformation, which would only remove the marking [along data dependencies](/docs/foundry/building-pipelines/remove-inherited-markings/). Learn how to [remove markings](/docs/foundry/platform-security-management/manage-markings/#remove-markings) safely before removing them.

## [](#use-markings)Use markings

Markings are designed to _restrict_ access to resources like files, folders, and Projects. Markings should not be used to _provision_ access. When a user satisfies a set of marking criteria, they receive access to the marking and associated resources. However, a user _eligible_ for access should not always _have_ access. Users should be granted access to files based on role-based permissions on Projects.

For example, assume that a `PII` marking is used to restrict access to all Foundry data that contains employee PII. This PII may be in financial records (like a Social Security number), health records (like information about age, gender, or diagnosis), or other personal data such as name or address.

To work with PII, users need to take proper training. Suppose a user from the financial department has completed the required training and is eligible for access to the `PII` marking. As this user is from the financial department, the user is granted the `Viewer` role on a financial data Project. Even though this user is eligible to see other data containing employee PII, their role in the Project still governs their level of access.

Markings should be used to define access restrictions on sensitive data that requires additional protection. There are several ways to apply markings related to data sensitivity:

*   **One marking per sensitive data category**
    *   In the most commonly used marking structure, one marking is created per sensitive data category. Each marking restricts access to all resources that contain the data category. If data has multiple types of sensitivities, all corresponding markings are applied to the resource; only users eligible to access all relevant sensitive categories can receive access to the resource.
    *   You may find it useful to establish well-defined criteria for marking requirements and sensitivity types. For example, you might mark any data containing personal attributes like gender, age, ethnicity, etc. with the `PII` marking.
*   **One marking per sensitive data owner**
    *   Under this structure, data owners can decide how to restrict access to data they own. With one marking per sensitive data owner, the sensitive data owned by a team or group of users is marked and users are granted access to the marking at the data owner’s discretion. For example, all data produced, consumed, and managed by the sales team could be marked with the `Sales Data` marking by the data owner, who would only grant access to sales data to eligible users.
    *   To provide data owners additional control over their data assets, markings propagate. This means that if a user with access to the data tries to create derived resources from the data to share with another user, the data owner will need to grant the other user access to the marking to unlock their access to the derived resources.
*   **Markings for different pipeline stages**
    *   Datasets may be ingested into Foundry in raw form and usually undergo processing and transformation before being ready for sharing with end users. Raw data may contain sensitive information that is unsuitable for downstream users, and an administrator may choose to apply a `Raw Data` marking to restrict access from unauthorized users. After processing to remove PII (such as hashing or encryption), an administrator can remove the `Raw Data` marking and apply other relevant markings to secure data further along the pipeline.
*   **Use of markings to restrict data discovery**
    *   Since markings restrict access in an all-or-nothing manner, you should use them if you must hide the existence of a resource like a file, folder, or Project. Markings can ensure that users who do not have access to the marking will not see the marked data in search results or in the Project/folder view.

An implementation of markings in Foundry may use a combination of strategies discussed above. For instance, you could have a `Raw Data` marking at the beginning of the pipeline followed by one marking per sensitive data category post-processing.

### [](#example-protect-healthcare-data)Example: Protect healthcare data

Consider three tiers of sensitive patient data at a hypothetical healthcare organization:

*   Synthetic data: This is the least sensitive data, created to mimic actual patient records. All synthetic data is marked by the `Synthetic Data` marking.
*   De-identified data: This type of data has some sensitive fields, but all direct identifiers have been removed. This data might be combined with other data files to identify patients. All such data is marked with the `De-identified Data` marking.
*   Data with identifiers: This type of data potentially contains identifiers which can be used to directly identify individual patients. This is the highest level of sensitivity for patient data. All such data is marked with the `Identifiable Data` marking.

In this case, the data tiers are hierarchical, and users who have access to the `Identifiable Data` marking also have access to the `De-identified Data` marking and the `Synthetic Data` marking. Similarly, users with access to the `De-identified Data` marking also have access to `Synthetic Data` marking.

Within Foundry, data with identifiers (marked with the `Identifiable Data` marking) is transformed into de-identified data (marked with the `De-identified Data` marking) by removing the identifier fields. The marking manager or data owner reviews any changes in the transform logic to ensure that all identifiers are absent from the de-identified data. Additional complex transforms generate synthetic data which is marked with the `Synthetic Data` marking. At each transformation stage, the previous marking is removed. A marking that highlights the updated state of the data is then added, as shown with notional data in the following screenshot.

![data-transformation-markings](/docs/resources/foundry/security/markings-1.png)

### [](#example-protect-investigation-data)Example: Protect investigation data

Case investigation data is particularly sensitive, as with anti-money laundering investigations. Data from one case must not mix with data from another case. Moreover, data from one case should not be visible to the investigator when that investigator is reviewing a different case. Markings enable these case access restrictions:

*   Data about a particular case, including resources, images, datasets, other evidence, is marked with a unique `Case - xxxxxx` marking where `xxxxxx` represents the case number.
*   Only investigators who are investigators for a particular case are granted access to the case marking. An investigator may have access to multiple cases at a given time, but such access would be distinguished by individual markings.

![case-markings](/docs/resources/foundry/security/markings-2.png)

### [](#example-protect-banking-data)Example: Protect banking data

In a hypothetical bank, each team or department exercises full control over the data that it produces or manages. That is, each team decides which other teams can access their data assets, whether in whole or in part. For this example, we simplify the organizational setup by considering teams with corresponding markings: Consumer Finance, Internal Compliance, and Marketing.

*   Assume that the Consumer Finance team and the Marketing team give the Internal Compliance team access to, respectively, the `Consumer Finance` and `Marketing` markings. Then, the Internal Compliance team can verify that data is being used appropriately for pre-approved workflows and conduct a quarterly audit.
*   The results of the quarterly audit are captured in a report with the `Internal Compliance` marking, with the other two markings removed. These audit results can only be accessed by the Internal Compliance team. If the Internal Compliance team wants to share the quarterly audit report with the DPO (Data Protection Office), the Internal Compliance team can grant the DPO access to the `Internal Compliance` marking so that the DPO can review the compliance report.

![team-markings](/docs/resources/foundry/security/markings-3.png)

Review the [management documentation](/docs/foundry/platform-security-management/manage-markings/) on how to configure markings.

## [](#use-scoped-sessions)Use scoped sessions

[Scoped sessions](/docs/foundry/administration/configure-scoped-sessions/) enable a user to pick a subset of pre-defined markings to access during their Foundry session to create a visual separation between different types of work. If scoped sessions are enabled for your organization, you might have to pick a scoped session after you log into Foundry. This restricts your Foundry access to the subset of markings in the scoped session.

![scoped session login example](/docs/resources/foundry/security/scoped_session_login_example.png)

After you select a scoped session, there will be a workspace banner showing the name of the scoped session.

![scoped session workspace banner](/docs/resources/foundry/security/scoped_session_banner.png)

If you have access to multiple scoped sessions, you can hover over the workspace banner and select **Change scoped session**. This will bring up the scoped session dialog seen at login and allow you to choose a scoped session. If you pick a different scoped session than the current scoped session, the page will refresh, and you will be restricted to the new scoped session you picked.

![change scoped session](/docs/resources/foundry/security/change_scoped_session.png)

In addition, some users might have the option to enter the **Unscoped access** session. This option allows a user to bypass the scoped session restriction and have access to all their markings.

[←

PREVIOUSBranching restricted views

](/docs/foundry/security/branching-restricted-views/)

[

NEXTClassification-based Access Controls

→](/docs/foundry/security/classification-based-access-controls/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
