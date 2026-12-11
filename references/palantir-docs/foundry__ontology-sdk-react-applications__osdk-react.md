<!-- source: https://www.palantir.com/docs/foundry/ontology-sdk-react-applications/osdk-react/ | fetched: 2026-12-11 -->
# [](#build-applications-with-osdkreact)Build applications with `@osdk/react`

The `@osdk/react` library connects the Ontology Software Development Kit (OSDK) to the React component lifecycle. It provides typed hooks and a shared cache so that you can load and update Ontology data without managing each request and its state separately.

We recommend always using `@osdk/react` when building React applications with the OSDK. It provides a more declarative and maintainable way to interact with your Ontology data.

## [](#capabilities)Capabilities

With `@osdk/react`, you can:

*   Query objects, object sets, links, and aggregations with typed React hooks.
*   Apply and validate actions, including optimistic updates.
*   Call Ontology functions and track their dependencies.
*   Share normalized, cached objects across components.
*   Automatically synchronize affected cached objects after actions.

## [](#example)Example

The following component loads incomplete `Todo` objects from a generated OSDK package:

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27`
`import { Todo } from "@my/osdk"; import { useOsdkObjects } from "@osdk/react";  function TodoList() {   const { data, error, isLoading } = useOsdkObjects(Todo, {     orderBy: { createdAt: "desc" },     where: { isComplete: false },   });    if (data == null && isLoading) {     return <div>Loading...</div>;   }    if (error) {     return <div>Error: {error.message}</div>;   }    if (data == null) {     return <div>No todos found</div>;   }    return (     <div>       {data.map(todo => <div key={todo.$primaryKey}>{todo.title}</div>)}     </div>   ); }`

For installation, provider setup, hook options, and additional examples, review the [OSDK React documentation ↗](https://palantir.github.io/osdk-ts/react/getting-started).

[←

PREVIOUSOverview

](/docs/foundry/ontology-sdk-react-applications/overview/)

[

NEXTOSDK React components

→](/docs/foundry/ontology-sdk-react-applications/osdk-react-components/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
