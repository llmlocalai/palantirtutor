<!-- source: https://www.palantir.com/docs/foundry/code-workbook/getting-started/ | fetched: 2026-12-11 -->
# [](#getting-started)Getting started

## [](#set-up-the-dataset)Set up the dataset

This tutorial uses a publicly available dataset ([download titanic\_dataset.csv](/docs/resources/foundry/code-workbook/titanic_dataset.csv)) containing information about passengers on the Titanic.

The dataset includes name, age, sex, and other identifying information about passengers on the Titanic. Navigate to Foundry and open your personal Project. Create a folder named `Code Workbook Tutorial` and upload the Titanic dataset there, naming it `titanic_dataset`.

## [](#set-up-a-code-workbook)Set up a Code Workbook

Click the **New** button in the Project and select **Code Workbook** to create a new Workbook.

## [](#import-a-dataset)Import a dataset

Click **Import Dataset** to begin. In the dialog that appears, search for `titanic_dataset`. Choose the file you created during the setup process, which should be in `/user/Code Workbook Tutorial/titanic_dataset`.

Once you have identified the desired dataset, click on the file and then click Select to add the dataset to your graph.

## [](#transforming-data-using-python)Transforming data using Python

Now that `titanic_dataset` is imported into the workbook, we can transform it using code and pieces of reusable logic. Add a downstream transform by hovering over `titanic_dataset` and clicking the **+** sign. This brings up a dropdown showing various transformation options - choose Python.

![Selecting Python as transform language](/docs/resources/foundry/code-workbook/getting-started-transform-python.png)

A Python code node now appears on the graph, with a connecting line showing it is a child of `titanic_dataset`. Give this transform an alias, `titanic_filtered`, by clicking into the text box at the top of the logic tab.

By default, newly created transforms are not saved as datasets in Foundry. You can choose to save the results of a transform as a dataset by clicking on the **Save as dataset** toggle. [Learn more about saving transforms as datasets.](/docs/foundry/code-workbook/optional-data-persistence/) Transforms that are saved as datasets have two names: the alias, and the name of the Foundry dataset.

## [](#using-a-pandas-dataframe)Using a Pandas dataframe

If you are more comfortable using Pandas syntax, you are able to use Pandas in Python nodes. Update `titanic_filtered` to use Pandas.

First, we need to change the input type of `titanic_dataset`. Click into the Inputs tab in the logic panel and expand the sidebar. You will see that the Input Type is set as Spark dataframe. Click the dropdown and select Pandas dataframe to change the input type of `titanic_dataset` to a Pandas dataframe.

Next, update your code to work with a Pandas dataframe, performing the same filter.

Copied!

`1 2 3`
`def titanic_filtered(titanic_dataset):     output_df = titanic_dataset[(titanic_dataset['Survived'] == 1) & (titanic_dataset['Sex'] == 'female')]     return output_df`

This code will output a Pandas dataframe with the female Titanic survivors.

## [](#using-console)Using Console

The console provides a REPL (read-evaluate-print loop) for Code Workbook, enabling rapid, ad-hoc analysis of any transform or input dataset on the graph. To allow for quick iteration in your preferred language, there is a console for each enabled language in your workbook.

Open the console, located on the right hand side of the page. Choose the Python console:

![Python console](/docs/resources/foundry/code-workbook/getting-started-python-console.png?width=300)

You can quickly experiment with the data by executing commands in Python. You can also send code from a transform to run in the console by highlighting the code and using the [keyboard shortcut](/docs/foundry/code-workbook/keyboard-shortcuts/) `Cmd+Shift+Enter` (macOS) or `Ctrl+Shift+Enter` (Windows).

First, you must import the following PySpark SQL functions in the Python console:

Copied!

`1`
`import pyspark.sql.functions as F`

Then, determine the maximum age of female Titanic survivors:

Copied!

`1`
`titanic_filtered.select(F.max('Age')).show()`

You can also use the SQL console to calculate the same statistic:

Copied!

`1`
`SELECT max(Age) AS max_age FROM titanic_filtered`

[←

PREVIOUSOverview

](/docs/foundry/code-workbook/overview/)

[

NEXTCore concepts

→](/docs/foundry/code-workbook/core-concepts/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
