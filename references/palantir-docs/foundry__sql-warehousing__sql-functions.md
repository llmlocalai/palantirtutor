<!-- source: https://www.palantir.com/docs/foundry/sql-warehousing/sql-functions/ | fetched: 2026-12-12 -->
# [](#ontology-sql-functions)Ontology SQL functions

Ontology SQL functions allow you to define reusable, parameterized queries over [ontology](/docs/foundry/ontology/overview/) objects using SQL. Once published, an ontology SQL function can be used anywhere in Foundry that accepts ontology functions, including Workshop, Actions, Automate, and the Ontology SDK (OSDK).

Ontology SQL functions are read-only: you cannot modify the ontology from within an ontology SQL function.

## [](#define-your-function-with-sql)Define your function with SQL

You can write ontology SQL functions in [SQL Studio](/docs/foundry/sql-warehousing/sql-studio/). You must be in [Object mode](/docs/foundry/sql-warehousing/sql-studio/#object-mode) to create a function.

Functions support parameters, which are declared using [variables](/docs/foundry/sql-warehousing/ontology-sql/#using-variables) in the [SQL dialect](/docs/foundry/sql-warehousing/sql-dialect/). In the example below, `animalParam` is a parameter that is passed in when the function is called. The default value `'dog'` is used when testing the query in the editor.

Literal parameters can only hold literal values (for example, a string, number, or boolean) of the [data types](/docs/foundry/sql-warehousing/sql-dialect/#data-types) supported by the ontology SQL dialect. A parameter cannot contain a SQL fragment or expression, and can only be used in positions where the SQL dialect expects a literal value, such as the right-hand side of a `WHERE` clause comparison.

ObjectSet parameters only belong in a `FROM` clause.

Copied!

`1 2 3 4 5`
``DECLARE @animalParam STRING = 'dog';  SELECT * FROM `ri.ontology.main.object-type...` WHERE animaltype = @animalParam;``

## [](#publish-your-function)Publish your function

When you are satisfied with your function, save your worksheet and select the **Publish** button. Your worksheet must be saved to a project before you can publish the function.

![Publish function button.](/docs/resources/foundry/sql-warehousing/publish-function.png?width=250)

In the **Publish function** dialog, provide a **Name** and **API name** for your function, as with any other function in Foundry.

![Publish function name and API name dialog.](/docs/resources/foundry/sql-warehousing/publish-function-name.png?width=500)

## [](#use-your-function)Use your function

Ontology SQL functions return a list of structs whose fields match the selected columns, with one struct per row in the result. When only a single column is selected, the function returns a list of that column's type instead. For example, `SELECT animal, animalType, age FROM ...` returns `List<Struct<animal: STRING, animalType: STRING, age: INTEGER>>`, while `SELECT animal FROM ...` returns `List<STRING>`.

After your function is published, it can be [used throughout Foundry](/docs/foundry/functions/use-functions/) like any other ontology function, including in Workshop, Actions, Automate, and OSDK. Ontology SQL functions can also be called from TypeScript and Python functions. As with other functions in Foundry, Ontology SQL functions support querying on [branches](/docs/foundry/global-branching/overview/) and [scenarios](/docs/foundry/workshop/scenarios-overview/).

For details on Ontology SQL more broadly, refer to the [Ontology SQL overview](/docs/foundry/sql-warehousing/ontology-sql/).

[←

PREVIOUSSQL permissions

](/docs/foundry/sql-warehousing/sql-permissions/)

[

NEXTSQL dialect

→](/docs/foundry/sql-warehousing/sql-dialect/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
