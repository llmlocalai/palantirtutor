<!-- source: https://www.palantir.com/docs/foundry/code-repositories/recall-artifact/ | fetched: 2026-12-12 -->
# [](#recall-an-artifact)Recall an Artifact

It is possible to recall Conda Artifacts to stop downstream consumers from compiling code with the recalled version. We recommend having patch versions available for recalled Artifacts before starting the recall process.

Follow these steps to recall an Artifact:

1.  [Search](/docs/foundry/code-repositories/artifact-repositories-nav/) for the Conda Artifact in your Artifact Repository and select it to view the Version History section in the summary page.
    
2.  Select the version to recall and then choose **Recall**.  
      
    ![Select version and click Recall](/docs/resources/foundry/code-repositories/ar-recall-select.png)  
      
    
3.  A **Recall artifacts** pop-up will appear. Enter the reason for recalling the Artifact in the field.  
      
    ![Enter recall reason](/docs/resources/foundry/code-repositories/ar-recall-reason.png?width=300)  
      
    
4.  View the Version History again to see that the Artifact is now marked as `Recalled`.  
      
    ![Version marked as recalled.](/docs/resources/foundry/code-repositories/ar-recall-overview.png)  
      
    

## [](#unrecall)Unrecall

You can unrecall an Artifact.

To unrecall an Artifact, select the version of a recalled Artifact and click **Unrecall**.

![Unrecall](/docs/resources/foundry/code-repositories/ar-unrecall.png)

## [](#delete)Delete

You can recall Conda Artifacts, but you cannot manually delete Artifacts in an Artifact repository. To have Docker images deleted automatically, [add an expiration policy](/docs/foundry/code-repositories/docker-image-expiration/) when you build and push them. To delete any other Artifact, including a Docker image published without a policy, you must [delete the Artifact repository](/docs/foundry/code-repositories/delete-artifact-repository/).

[←

PREVIOUSPublish an Artifact

](/docs/foundry/code-repositories/publish-artifact/)

[

NEXTConfigure expiration for Docker images

→](/docs/foundry/code-repositories/docker-image-expiration/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
