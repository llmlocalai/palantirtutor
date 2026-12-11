<!-- source: https://www.palantir.com/docs/foundry/ai-fde/aip-skills/ | fetched: 2026-12-11 -->
# [](#aip-skills)AIP skills

AIP skills turn your team's knowledge and workflows into reusable context and instructions for AI FDE. Capture project-specific guidance, team conventions, and use case context in a skill, then share it so others can apply the same expertise in their own sessions.

Each skill has a name, a description of when to use it, and a Markdown body containing the instructions. AI FDE uses the description to decide when an enabled skill is relevant and loads its instructions as needed.

Administrators can configure skill promotions for all AI FDE users or selected groups in an enrollment. See [Admin configuration](/docs/foundry/ai-fde/admin-configuration/) for the Control Panel workflow.

## [](#create-a-skill)Create a skill

To create a skill from AI FDE:

1.  Open **AIP Skills** in the ribbon above the input field, then select **Add skills**.
    
2.  Select **Create new skill**.
    
3.  Configure the following fields:
    
    Field
    
    Purpose
    
    **Name**
    
    How AI FDE identifies the skill. For example, `build-standard-pipeline`.
    
    **Description**
    
    Tells AI FDE when to load the skill. For example, `Always use this skill before creating or modifying a pipeline to apply the team's naming and validation conventions.`
    
    **Skill body**
    
    The instructions to follow, written in Markdown.
    
4.  Select **Save as**, choose a name and folder for the resource, then select **Save**.
    

To share a skill with your team, save it in a project or folder they can access. Like other Foundry resources, skills inherit permissions from the project or folder where they are saved.

## [](#configure-and-use-skills)Configure and use skills

Add and enable skills to make them available to AI FDE in your current session:

1.  Open **AIP Skills** above the input field, select **Add skills**, and choose a skill to add to your session.
2.  Ensure the skill is enabled in the **AIP Skills** menu.
3.  Enable the **Load skills** [capability](/docs/foundry/ai-fde/modes-and-capabilities/#capabilities) so AI FDE can load its instructions.

![The AIP Skills menu above the input field provides an Add skills control and access to skill set settings.](/docs/resources/foundry/ai-fde/ai-fde-skill-ribbon.png)

Skills added through this menu appear under **This session** and apply only to the current session. Add them to [your skill set](#manage-your-skill-set) to make them available in future sessions.

AI FDE can only automatically load skills that are enabled in the current session. Disabling a skill prevents automatic loading, but instructions already loaded remain in the conversation. For each enabled skill, AI FDE uses its description to decide when it applies to your request.

### [](#manage-your-skill-set)Manage your skill set

Your skill set is a personal collection of skills saved for reuse across sessions. Every new AI FDE session you start includes these skills, enabled or disabled according to your saved settings.

To manage your collection, open the **AIP Skills** menu and select the settings icon (**Manage skill set**) beside **Skill set**. Add the skills you want available by default and turn each one on or off.

Before selecting **Save**, review **Apply to current session**, which is selected by default. Leave it selected to replace the current session's skill configuration with your updated skill set, including which skills are enabled. This removes session-only skills from the configuration unless you have added them to your skill set. Clear the checkbox to save your defaults for future sessions without changing the current session.

![The Skills settings show a personal skill set with the build-standard-pipeline skill enabled.](/docs/resources/foundry/ai-fde/ai-fde-skill-set.png)

## [](#faq)FAQ

Use the following checks if skills do not behave as expected.

### [](#why-is-my-skill-not-being-loaded)Why is my skill not being loaded?

Check that the **Load skills** capability is enabled and the skill is enabled in the current session. Then review the skill's **Description** field, which AI FDE uses to decide whether the skill applies to your request. Describe the specific tasks and situations where AI FDE should use it. For example, use `Always use this skill before creating or modifying a pipeline to apply the team's naming and validation conventions.` instead of `Pipeline helper`.

### [](#why-is-my-skill-missing-from-a-new-session)Why is my skill missing from a new session?

Skills added under **This session** apply only to that session. Add the skill to [your skill set](#manage-your-skill-set) to make it available in all future sessions.

[←

PREVIOUSModes and capabilities

](/docs/foundry/ai-fde/modes-and-capabilities/)

[

NEXTAdmin configuration

→](/docs/foundry/ai-fde/admin-configuration/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
