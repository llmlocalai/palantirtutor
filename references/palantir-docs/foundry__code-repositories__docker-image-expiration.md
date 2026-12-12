<!-- source: https://www.palantir.com/docs/foundry/code-repositories/docker-image-expiration/ | fetched: 2026-12-12 -->
# [](#configure-expiration-for-docker-images)Configure expiration for Docker images

You can set an expiration policy on a Docker image to have it deleted from its Artifact repository automatically. An image can expire a set period after it was last pushed, or after a set period without being pulled. Expiration is useful for short-lived images, such as images built for testing or for development branches, because you cannot manually delete Artifacts. Images without an expiration policy are never deleted automatically.

Expired images are permanently deleted. When an image expires, every tag in the Artifact repository that points to it is deleted, including tags under other image names. Any workflow that pulls the image afterward fails.

## [](#expiration-policies)Expiration policies

To set an expiration policy, add one or both of the following annotations to the image:

Annotation

Description

`com.palantir.artifacts.expires-after`

Deletes the image when the specified period has passed since it was last pushed to a tag, even if it is still being pulled.

`com.palantir.artifacts.delete-if-idle`

Deletes the image when it has not been pulled for the specified period. Pushing the image to a tag restarts the period.

If an image has both annotations, it is deleted when either condition is met.

Specify each period as a whole number and a unit, for example `30m`, `12h`, or `30d`. Periods must be greater than 0 and no longer than 365 days. A value outside these limits or in an unsupported format, such as `2w` or `1d12h`, fails the push with a `MANIFEST_INVALID` error.

A `delete-if-idle` period shorter than 1 day is treated as 1 day. An empty value is ignored, and the image is published without that condition.

## [](#expiration-behavior)Expiration behavior

For `delete-if-idle`, any request for the image by tag or digest counts as a pull. Pulling a platform-specific image directly by its digest does not count as a pull of its image index, so the index can still expire and delete that image.

When an image index expires, the platform-specific images it contains are also deleted, unless another tag or image index still references them. Layers shared with other images are kept.

You cannot change the policy of a published image. Pushing an image with different annotations creates a new image with a new digest, and the original image keeps its policy.

Deletion is not immediate. An image with `delete-if-idle` can remain for about a day longer than its period, so do not rely on expiration to delete an image at a precise time.

## [](#add-an-expiration-policy-to-an-image)Add an expiration policy to an image

Add the annotations and push the image in the same `docker build` command. Docker drops annotations when it saves an image to your local image store, so an image you build first and push later with `docker push` has no expiration policy.

### [](#1-log-in-to-your-artifact-repository)1\. Log in to your Artifact repository

On the **Publish** tab of your Artifact repository:

1.  Select **Docker** from the dropdown menu, then select **Generate token**, as described in [Publish an Artifact](/docs/foundry/code-repositories/publish-artifact/).
2.  In the **Parameters** section, enter the **Image name** and **Tag** for your image.
3.  From the **Instructions** section, run the commands that set `REPOSITORY` and `TOKEN`, and the `docker login` command. Do not run the `docker build` or `docker push` commands; the command in the next step replaces them.

### [](#2-build-and-push-the-image)2\. Build and push the image

Multi-platform images and images with build attestations are stored as an image index. Docker adds attestations by default, so add the annotation to the index with the `index:` prefix:

Copied!

`1 2 3 4 5`
`docker build \   --annotation "index:com.palantir.artifacts.expires-after=7d" \   --platform linux/amd64 \   --tag <REGISTRY>/<IMAGE_NAME>:<TAG> \   --push .`

Replace `<REGISTRY>/<IMAGE_NAME>:<TAG>` with the image reference from the `docker build` command in the **Instructions** section. To use `delete-if-idle` instead, change the annotation name. To set both policies, repeat the `--annotation` flag with the `index:` prefix on each.

For more information about annotation syntax and the `index:` prefix, review the [Docker documentation on annotations ↗](https://docs.docker.com/build/metadata/annotations/).

If your build produces an image index and you leave out the `index:` prefix, the build and push still succeed, but the image does not expire.

If the build fails:

*   `index annotations not supported for single platform export` means your build does not produce an image index. Remove the `index:` prefix and run the command again.
*   `unknown flag: --annotation` means your version of Docker Buildx does not support the `--annotation` flag. Update Docker so that `docker buildx version` reports version 0.12 or later.

### [](#3-confirm-the-policy)3\. Confirm the policy

Run the following command and check that the expiration annotation is in the top-level `annotations` field:

Copied!

`1`
`docker buildx imagetools inspect <REGISTRY>/<IMAGE_NAME>:<TAG> --raw`

If the annotation is missing, the image does not expire. Push the image again with the corrected annotation; the image you pushed without a policy remains in the repository.

[←

PREVIOUSRecall an Artifact

](/docs/foundry/code-repositories/recall-artifact/)

[

NEXTManage permissions

→](/docs/foundry/code-repositories/manage-permissions/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
