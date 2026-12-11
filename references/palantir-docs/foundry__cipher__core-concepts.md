<!-- source: https://www.palantir.com/docs/foundry/cipher/core-concepts/ | fetched: 2026-12-11 -->
# [](#core-concepts)Core concepts

This page provides an introduction to the core concepts of Cipher.

## [](#channels)Channels

A **Cipher Channel** is a Foundry resource that is visible in the filesystem workspace. A Channel serves as the starting point to create your encryption or hashing framework. Channels describe a specific protocol for obfuscating or de-obfuscating values, including either an encryption algorithm, parameters and values for the encryption keys, or a hashing algorithm and secret.

[Learn how to create a Cipher channel.](/docs/foundry/cipher/getting-started/#create-a-cipher-channel)

![Cipher Channel](/docs/resources/foundry/cipher/channel_view.png)

## [](#licenses)Licenses

A **Cipher License** is a Foundry resource accessible in the filesystem workspace that controls permissions to use cryptographic operations defined in a given Cipher Channel. Each License corresponds to exactly one parent Channel. Users with access privileges which allow them to view a License can use all the Channel operations the License allows. Like other Foundry resources, a License can be moved around and shared; however, any changes will affect user accessibility for the Channel associated with the License.

[Learn how to issue a Cipher license.](/docs/foundry/cipher/getting-started/#issue-a-license)

![Cipher License](/docs/resources/foundry/cipher/cipher_license_view.png)

## [](#cipher-encrypted-values)Cipher-encrypted values

Values encrypted with Cipher follow a format known as a _Cipher-encrypted value_ which has the following syntax: `CIPHER::<channel-rid>::<encrypted-value>::CIPHER`. This format allows the Cipher service to gather the metadata needed to decrypt the value, providing the user has the right permissions.

[←

PREVIOUSOverview

](/docs/foundry/cipher/overview/)

[

NEXTGetting started

→](/docs/foundry/cipher/getting-started/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
