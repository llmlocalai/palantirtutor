<!-- source: https://www.palantir.com/docs/foundry/code-repositories/publish-artifact/ | fetched: 2026-12-12 -->
# [](#publish-an-artifact)Publish an Artifact

To add an Artifact to an Artifact repository, follow these steps to generate a token and view publish instructions:

1.  Navigate to the **Publish** tab in the interface.
    
2.  Select the type of Artifact to publish from the dropdown menu.  
      
    ![Select Artifact type](/docs/resources/foundry/code-repositories/ar-publish-select.png?width=300)  
      
    
3.  Select **Generate token**.  
      
    ![Generate token](/docs/resources/foundry/code-repositories/ar-publish-generate-token.png)  
      
    
4.  View the generated token in the token field. The text under the token field will show for how long the token is valid.  
      
    ![Generated token](/docs/resources/foundry/code-repositories/ar-publish-generated-token.png)  
      
    
5.  (Optional) For some Artifact types, you can update the publishing instructions with parameter commands. Add commands in the field of the **Parameters** section.  
      
    ![Add parameters](/docs/resources/foundry/code-repositories/ar-publish-param.png)  
      
    
6.  Run the commands listed in the **Instructions** section to publish your Artifact.  
      
    ![Instructions](/docs/resources/foundry/code-repositories/ar-publish-instructions.png)  
      
    
7.  When prompted, provide the additional details listed in the **Details** section.  
      
    ![Details](/docs/resources/foundry/code-repositories/ar-publish-details.png)  
      
    

Now that you know how to publish an Artifact, learn how to [recall Artifacts](/docs/foundry/code-repositories/recall-artifact/) or [configure expiration for Docker images](/docs/foundry/code-repositories/docker-image-expiration/).

## [](#find-consumers-of-a-conda-artifact)Find consumers of a Conda artifact

Consumer tracking is only available for Conda artifacts. To identify which repositories consume a specific Conda artifact:

1.  Navigate to the **Search** tab in Artifact Repositories.
2.  Set the format dropdown to **Conda**.
3.  Use the search bar to locate the artifact by name.
4.  Select the artifact from the search results to open its version history.
5.  Find the specific version you are interested in.
6.  Select the arrow to the right of the **Downloads** column.
7.  The **</> Consumers** section lists all repositories consuming that version of the artifact.

[←

PREVIOUSDelete an Artifact repository

](/docs/foundry/code-repositories/delete-artifact-repository/)

[

NEXTRecall an Artifact

→](/docs/foundry/code-repositories/recall-artifact/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
