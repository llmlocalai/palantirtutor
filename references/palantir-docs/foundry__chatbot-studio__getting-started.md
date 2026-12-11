<!-- source: https://www.palantir.com/docs/foundry/chatbot-studio/getting-started/ | fetched: 2026-12-11 -->
# [](#getting-started)Getting started

This guide walks you through building your first AIP Chatbot in AIP Chatbot Studio (formerly AIP Agent Studio). You will open the application, create and configure a chatbot, test it, and publish it for others to use.

## [](#prerequisites)Prerequisites

Before you begin, ensure that you have the following:

*   [AIP enabled on your enrollment](/docs/foundry/aip/enable-aip-features/) and permission to use [AIP capabilities for custom workflows](/docs/foundry/aip/enable-aip-features/#aip-permissions), which include AIP Chatbot Studio
*   At least one large language model (LLM) [enabled on your enrollment](/docs/foundry/aip/supported-llms/#llm-availability-prerequisites)
*   Permission to create files in the [project](/docs/foundry/getting-started/projects-and-resources/) or folder where you want to save your AIP Chatbot

## [](#access-aip-chatbot-studio)Access AIP Chatbot Studio

To open AIP Chatbot Studio:

1.  In the [workspace navigation sidebar](/docs/foundry/getting-started/orientation-and-nav/#workspace-navigation-sidebar) on the left side of the platform, select **Applications** to open the [Applications portal](/docs/foundry/getting-started/orientation-and-nav/#applications-portal).
2.  Enter `Chatbot` in the search box, then select **AIP Chatbot Studio** from the results.

Alternatively, select **Search…** in the sidebar or press `Cmd+J` (macOS) or `Ctrl+J` (Windows) to open [Quicksearch](/docs/foundry/compass/quicksearch/). Then, enter `AIP Chatbot Studio` and select the **AIP Chatbot Studio** result.

If AIP Chatbot Studio does not appear in your search results, you might not have access to it. Ask your platform administrator to review the [prerequisites](#prerequisites) and the [application access](/docs/foundry/administration/configure-application-access/) settings for your enrollment.

AIP Chatbot Studio opens to a home page that lists chatbots that you recently opened, along with reference examples. To see all chatbots that you can access, select **All**.

![The AIP Chatbot Studio home page lists recent chatbots, and the New AIP Chatbot button is in the upper right.](/docs/resources/foundry/chatbot-studio/aip-chatbot-studio-home.png)

## [](#create-an-aip-chatbot)Create an AIP Chatbot

AIP Chatbots are saved as files in a project or folder, and they have the same granular access controls as other resources in the platform.

To create an AIP Chatbot:

1.  On the AIP Chatbot Studio home page, select **New AIP Chatbot** in the upper right.
2.  Select the default name (`My New Chatbot` followed by a timestamp) and enter a name for your chatbot. Optionally, add a description and an avatar image to fit the context of your application. Users of your chatbot see these details. If you do not add an avatar, AIP Chatbot Studio uses a gray robot icon.
3.  Under **Save location**, choose **Select a location**. In the **Select project or folder** dialog, choose a project or folder from the **Location** dropdown menu, or select **Browse** to navigate to one. Then, select **Save**. If you do not have a suitable location and you have [permission to create projects](/docs/foundry/security/projects-and-roles/#create-projects), select **Browse**, then select **\+ Create new project**.  
      
    ![The AIP Chatbot Studio creation page shows the chatbot name, description, and file location options.](/docs/resources/foundry/chatbot-studio/new-aip-chatbot-creation.png)  
      
    
4.  Select **Create chatbot** in the lower right. This button is unavailable until you choose a save location. Your new chatbot opens in the AIP Chatbot Studio editor.

You can also create an AIP Chatbot directly from a project. Open a project or folder in **Files**, then select **\+ New > AIP Chatbot**.

![The New menu is filtered by the search term AIP, and the AIP Chatbot option is highlighted.](/docs/resources/foundry/chatbot-studio/new-chatbot.png?width=450)

Alternatively, [create an AIP Chatbot from within AIP Threads](/docs/foundry/threads/getting-started/#upgrade-a-thread-configuration-to-an-aip-chatbot).

## [](#set-up-an-aip-chatbot)Set up an AIP Chatbot

The left side of the editor contains a column of icons that open different panels. Hover over an icon to see its name. You use the following panels to set up your chatbot:

*   **Chatbot configuration:** Choose a model, write instructions, and add the information and tools that your chatbot can use.
*   **Conversation settings:** Customize the conversation experience, such as the prompts that users see when they start a conversation.

The chat panel in the center of the editor lets you [test your chatbot](#test-your-aip-chatbot) while you configure it.

The editor opens on the **Monitoring** panel. To begin setting up your chatbot, select **Chatbot configuration**.

### [](#choose-a-large-language-model-llm)Choose a large language model (LLM)

Under **Model settings**, select a model from the **Model** dropdown menu. The models available to you are a subset of those [enabled on your enrollment](/docs/foundry/aip/supported-llms/#llm-availability-prerequisites). Users of your chatbot should also have access to this model.

![AIP Chatbot Studio edit view, highlighting option to change the model.](/docs/resources/foundry/chatbot-studio/model-selection.png)

### [](#modify-the-system-prompt)Modify the system prompt

In the **Instructions** field, describe the chatbot's role and how it should accomplish its task. These instructions are part of the chatbot's [system prompt](/docs/foundry/chatbot-studio/core-concepts/#instructions-and-descriptions). For example:

Copied!

`1`
`You are an assistant for a maintenance team. Answer questions about equipment maintenance clearly and concisely. If you are not sure of an answer, say that you do not know.`

After you add [tools](/docs/foundry/chatbot-studio/tools/) or [application state](/docs/foundry/chatbot-studio/application-state/), press `/` in the **Instructions** field to refer to them and guide the chatbot on how to coordinate their usage. Make sure to describe the underlying business logic and the appropriate situations for using each tool.

![AIP Chatbot Studio edit view, highlighting option to change the system prompt.](/docs/resources/foundry/chatbot-studio/system-prompt.png)

### [](#set-the-temperature)Set the temperature

Use the **Temperature** slider to determine the balance between focused, deterministic output (default value `0`) and more random output (maximum value `1`).

![AIP Chatbot Studio edit view, highlighting option to set the model's temperature.](/docs/resources/foundry/chatbot-studio/temperature.png)

### [](#add-information-and-tools)Add information and tools

An AIP Chatbot can respond using only its model and instructions. To ground its responses in your enterprise's information, or to let it take actions, add any of the following in the **Chatbot configuration** panel:

*   **[Retrieval context](/docs/foundry/chatbot-studio/retrieval-context/):** Select **Add retrieval context** to include relevant Ontology objects, documents, or Function output with each message. Retrieval context is simple, fast, and recommended for most use cases. Ensure that users of your chatbot have access to the configured retrieval context to avoid errors at runtime.
*   **[Tools](/docs/foundry/chatbot-studio/tools/):** Select **Add tool** to let the chatbot query objects, run Functions, apply actions, and more. Use tools for complex and action-taking chatbots.
*   **[Application state](/docs/foundry/chatbot-studio/application-state/):** Select **Add variable** to provide the chatbot with state when it is deployed in [Workshop](/docs/foundry/workshop/overview/) or an external application.

### [](#add-conversation-starters)Add conversation starters

To customize the chatbot for your intended workflow, select **Conversation settings** on the left side of the editor. Under **Conversation guide**, enter text in the **Input placeholder** field and add example prompts under **Starting prompts**. Users see these when they start a conversation.

![AIP Chatbot Studio edit view, highlighting option to change the input placeholder and suggested prompts.](/docs/resources/foundry/chatbot-studio/conversation-starters.png)

## [](#test-your-aip-chatbot)Test your AIP Chatbot

To test your chatbot, enter a message in the chat panel in the center of the editor. The chat panel uses your current configuration, including changes that you have not saved yet. To [inspect how the chatbot generated a response](/docs/foundry/chatbot-studio/tools/#view-reasoning), expand the reasoning steps above the response, or select the **Expand all reasoning steps** icon below the response.

## [](#save-view-and-publish-an-aip-chatbot)Save, view, and publish an AIP Chatbot

When you are satisfied with your chatbot's responses, save and publish it:

1.  Select **Save** in the upper right of the editor. To add a description to your saved version, select the down arrow next to **Save**, then select **Save with description**.
2.  Select **Publish** to make your chatbot available for use in production environments. **Publish** and the publish settings icon next to it are unavailable while you have unsaved changes.  
      
    ![The View menu, the save button, and the Publish button with its publish settings icon are highlighted in the upper right of the AIP Chatbot Studio editor.](/docs/resources/foundry/chatbot-studio/save-view-publish.png)  
      
    

To view your AIP Chatbot in action from the perspective of an end user, select **View** and choose the desired version.

To give other users access to your chatbot, select **Share** in the upper right of the editor. If your project allows [role grants only at the project level](/docs/foundry/security/projects-and-roles/#role-grants-on-folders-and-files), grant users a role on the project instead. Users also need access to the model and the data sources that your chatbot uses.

You can also [publish your chatbot as a Function](/docs/foundry/chatbot-studio/chatbots-as-functions/#publish-a-chatbot-as-a-function), which allows you to run it through [Automate](/docs/foundry/automate/overview/) and [AIP Evals](/docs/foundry/aip-evals/overview/). To do so, select the publish settings icon next to **Publish**, select **Publish function from chatbot**, choose an Ontology, and enter the Function details. Then, select **Publish chatbot and function**.

## [](#track-aip-chatbot-feedback-and-usage)Track AIP Chatbot feedback and usage

After you publish your chatbot, use the panels on the left side of the editor to understand how it is used:

*   **Monitoring:** View the number of sessions and users, and the percentage of sessions that users marked as helpful or unhelpful. Users provide this feedback by giving a thumbs-up or thumbs-down in a conversation.
*   **Usage:** See where your chatbot is used, such as in Workshop applications, automations, and external deployments. You can also turn on **AIP Assist** to make the latest published version available in [AIP Assist](/docs/foundry/assist/agents-in-aip-assist/).

![AIP Chatbot Studio edit mode usage tab.](/docs/resources/foundry/chatbot-studio/usage-tab.png)

## [](#use-your-aip-chatbot)Use your AIP Chatbot

After you publish your AIP Chatbot, you can use it in the following places:

*   [AIP Threads](/docs/foundry/threads/getting-started/#aip-chatbot-mode)
*   [Workshop](/docs/foundry/workshop-widgets/aip-chatbot/#configure-the-aip-chatbot), using the AIP Chatbot widget
*   [AIP Assist](/docs/foundry/assist/agents-in-aip-assist/), after you turn on **AIP Assist** in the **Usage** panel
*   [Custom applications](/docs/foundry/chatbot-studio/foundry-apis/) built with [Developer Console](/docs/foundry/developer-console/create-application/), the [Ontology SDK](/docs/foundry/ontology-sdk/overview/), or [platform APIs](/docs/foundry/api/aip-agents-v2-resources/agents/agent-basics/)

For a guided, hands-on walkthrough that includes configuring an AIP Chatbot, take the [Speedrun: Your First AIP Workflow ↗](https://learn.palantir.com/speedrun-your-e2e-aip-workflow) course.

[←

PREVIOUSCore concepts

](/docs/foundry/chatbot-studio/core-concepts/)

[

NEXTApplication state

→](/docs/foundry/chatbot-studio/application-state/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
