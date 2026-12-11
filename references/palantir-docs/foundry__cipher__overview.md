<!-- source: https://www.palantir.com/docs/foundry/cipher/overview/ | fetched: 2026-12-11 -->
# [](#cipher)Cipher

Cipher is a service that allows users to obfuscate data using cryptographic operations (encryption, decryption, or hashing). Cipher manages algorithms and cryptography keys through **Channels** and **Licenses**. These concepts allow for secure management and enable new users (including users who do not code or those without specialized knowledge) to deploy privacy-enhancing tools in legible and reliable ways.

*   [Cipher Channels](/docs/foundry/cipher/core-concepts/#channels) reliably manage cryptographic algorithms and keys.
*   [Cipher Licenses](/docs/foundry/cipher/core-concepts/#licenses) allow users to control permissions and apply cryptographic operations to workflows (e.g. bulk encrypt columns of a dataset, decrypt individual values in [Object Explorer](/docs/foundry/object-explorer/overview/), and so on).

Foundry uses sophisticated encryption at the storage and network levels to secure data in transit and at rest. Cipher provides an additional layer on top of those protections, giving users the tools to configure privacy and governance protections in operational workflows.

A privacy best practice is to obfuscate identifiers when a workflow does not need the original values. This approach supports data minimization while preserving approved analytical or operational uses; review [privacy and civil liberties in practice](/docs/foundry/privacy-civil-liberties/pcl-in-practice/) for related design guidance.

![Workflow of a decryption request with Cipher](/docs/resources/foundry/cipher/decryption_request.gif)

[←

PREVIOUSCheckpoints / Add checkpoint configurations to a Marketplace product

](/docs/foundry/checkpoints/checkpoints-marketplace/)

[

NEXTCore concepts

→](/docs/foundry/cipher/core-concepts/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
