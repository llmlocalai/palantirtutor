<!-- source: https://www.palantir.com/docs/foundry/iceberg/code-examples/ | fetched: 2026-12-11 -->
# [](#code-examples)Code examples

This page provides code examples for working with Iceberg table inputs and outputs in Python transforms using the `transforms.tables` library, which is available through the `transforms-tables` package. For conceptual background on the APIs used below, see [Transforms with Iceberg](/docs/foundry/iceberg/python-transform-basics/).

## [](#example-generate-a-simple-iceberg-table)Example: Generate a simple Iceberg table

Copied!

`1 2 3 4 5 6 7 8 9 10 11`
`import polars as pl from transforms.api import transform from transforms.tables import IcebergOutput, TableOutput   @transform.using(     output=TableOutput("/.../Output") ) def compute(output: IcebergOutput):     df_custom = pl.DataFrame({"phrase": ["Hello", "World"]})     output.write_table(df_custom)`

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12`
`from transforms.api import LightweightContext, transform from transforms.tables import IcebergOutput, TableOutput   @transform.using(     output=TableOutput("/.../Output") ) def compute(ctx: LightweightContext, output: IcebergOutput):     conn = ctx.duckdb().conn     query = conn.sql("SELECT * FROM (VALUES ('Hello'), ('World')) AS t(phrase);")     query_arrow = query.to_arrow_table()     output.write_table(query_arrow)`

Copied!

`1 2 3 4 5 6 7 8 9 10 11`
`import pandas as pd from transforms.api import transform from transforms.tables import IcebergOutput, TableOutput   @transform.using(     output=TableOutput("/.../Output") ) def compute(output: IcebergOutput):     df_custom = pd.DataFrame({"phrase": ["Hello", "World"]})     output.write_table(df_custom)`

Copied!

`1 2 3 4 5 6 7 8 9 10`
`from transforms.api import transform, TransformContext from transforms.tables import TableOutput, TableTransformOutput   @transform.spark.using(     output=TableOutput("/.../Output") ) def compute(ctx: TransformContext, output: TableTransformOutput):     df_custom = ctx.spark_session.createDataFrame([["Hello"], ["World"]], schema=["phrase"])     output.write_dataframe(df_custom)`

## [](#example-iceberg-table-output-iceberg-table-input)Example: Iceberg table output, Iceberg table input

Copied!

`1 2 3 4 5 6 7 8 9 10 11`
`import polars as pl from transforms.api import transform from transforms.tables import IcebergInput, IcebergOutput, TableInput, TableOutput   @transform.using(     source_table=TableInput("/.../Input"),     output_table=TableOutput("/.../Output") ) def compute(source_table: IcebergInput, output_table: IcebergOutput):     output_table.write_table(source_table.polars())`

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14`
`from transforms.api import LightweightContext, transform from transforms.tables import IcebergInput, IcebergOutput, TableInput, TableOutput   @transform.using(     source_table=TableInput("/.../Input"),     output_table=TableOutput("/.../Output") ) def compute(ctx: LightweightContext, source_table: IcebergInput, output_table: IcebergOutput):     conn = ctx.duckdb().conn     conn.register("source_tbl", source_table.arrow())     query = conn.sql("SELECT * FROM source_tbl")     query_arrow = query.to_arrow_table()     output_table.write_table(query_arrow)`

Copied!

`1 2 3 4 5 6 7 8 9 10 11`
`import pandas as pd from transforms.api import transform from transforms.tables import IcebergInput, IcebergOutput, TableInput, TableOutput   @transform.using(     source_table=TableInput("/.../Input"),     output_table=TableOutput("/.../Output") ) def compute(source_table: IcebergInput, output_table: IcebergOutput):     output_table.write_table(source_table.pandas())`

Copied!

`1 2 3 4 5 6 7 8 9 10`
`from transforms.api import transform from transforms.tables import TableInput, TableOutput, TableTransformInput, TableTransformOutput   @transform.spark.using(     source_table=TableInput("/.../Input"),     output_table=TableOutput("/.../Output") ) def compute(source_table: TableTransformInput, output_table: TableTransformOutput):     output_table.write_dataframe(source_table.dataframe())`

## [](#example-iceberg-table-output-dataset-input)Example: Iceberg table output, dataset input

Copied!

`1 2 3 4 5 6 7 8 9 10 11`
`import polars as pl from transforms.api import transform, Input, LightweightInput from transforms.tables import IcebergOutput, TableOutput   @transform.using(     source_dataset=Input("/.../Input"),     output_table=TableOutput("/.../Output") ) def compute(source_dataset: LightweightInput, output_table: IcebergOutput):     output_table.write_table(source_dataset.polars())`

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13`
`from transforms.api import LightweightContext, transform, Input, LightweightInput from transforms.tables import IcebergOutput, TableOutput   @transform.using(     source_dataset=Input("/.../Input"),     output_table=TableOutput("/.../Output") ) def compute(ctx: LightweightContext, source_dataset: LightweightInput, output_table: IcebergOutput):     conn = ctx.duckdb().conn     query = conn.sql("SELECT * FROM source_dataset")     query_arrow = query.to_arrow_table()     output_table.write_table(query_arrow)`

Copied!

`1 2 3 4 5 6 7 8 9 10 11`
`import pandas as pd from transforms.api import transform, Input, LightweightInput from transforms.tables import IcebergOutput, TableOutput   @transform.using(     source_dataset=Input("/.../Input"),     output_table=TableOutput("/.../Output") ) def compute(source_dataset: LightweightInput, output_table: IcebergOutput):     output_table.write_table(source_dataset.pandas())`

Copied!

`1 2 3 4 5 6 7 8 9 10`
`from transforms.api import transform, Input, TransformInput from transforms.tables import TableOutput, TableTransformOutput   @transform.spark.using(     source_dataset=Input("/.../Input"),     output_table=TableOutput("/.../Output") ) def compute(source_dataset: TransformInput, output_table: TableTransformOutput):     output_table.write_dataframe(source_dataset.dataframe())`

## [](#example-dataset-output-iceberg-table-input)Example: Dataset output, Iceberg table input

Copied!

`1 2 3 4 5 6 7 8 9 10 11`
`import polars as pl from transforms.api import transform, Output, LightweightOutput from transforms.tables import IcebergInput, TableInput   @transform.using(     source_table=TableInput("/.../Input"),     output_dataset=Output("/.../Output") ) def compute(source_table: IcebergInput, output_dataset: LightweightOutput):     output_dataset.write_table(source_table.polars())`

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13`
`from transforms.api import LightweightContext, transform, Output, LightweightOutput from transforms.tables import IcebergInput, TableInput   @transform.using(     source_table=TableInput("/.../Input"),     output_dataset=Output("/.../Output") ) def compute(ctx: LightweightContext, source_table: IcebergInput, output_dataset: LightweightOutput):     conn = ctx.duckdb().conn     conn.register("source_tbl", source_table.arrow())     query = conn.sql("SELECT * FROM source_tbl")     output_dataset.write_table(query)`

Copied!

`1 2 3 4 5 6 7 8 9 10 11`
`import pandas as pd from transforms.api import transform, Output, LightweightOutput from transforms.tables import IcebergInput, TableInput   @transform.using(     source_table=TableInput("/.../Input"),     output_dataset=Output("/.../Output") ) def compute(source_table: IcebergInput, output_dataset: LightweightOutput):     output_dataset.write_table(source_table.pandas())`

Copied!

`1 2 3 4 5 6 7 8 9 10`
`from transforms.api import transform, Output, TransformOutput from transforms.tables import TableInput, TableTransformInput   @transform.spark.using(     source_table=TableInput("/.../Input"),     output=Output("/.../Output") ) def compute(source_table: TableTransformInput, output: TransformOutput):     output.write_dataframe(source_table.dataframe())`

[←

PREVIOUSTransforms with Iceberg

](/docs/foundry/iceberg/python-transform-basics/)

[

NEXTAdvanced Iceberg APIs

→](/docs/foundry/iceberg/advanced-apis/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
