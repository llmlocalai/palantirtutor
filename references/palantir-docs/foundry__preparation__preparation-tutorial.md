<!-- source: https://www.palantir.com/docs/foundry/preparation/preparation-tutorial/ | fetched: 2026-12-11 -->
# [](#create-a-simple-preparation)Create a simple preparation

Planned deprecation

Preparation is in the [planned deprecation](/docs/foundry/platform-overview/development-life-cycle/) phase of development and will be deprecated on May 4 2027. Full support remains available. We recommend migrating your workflows to Pipeline Builder for cleaning and preparing data and to take advantage of [Marketplace](/docs/foundry/marketplace/overview/) support.

The following tutorial will walk you through how to use Preparation to transform a spreadsheet of raw data to a cleaned and prepared dataset ready for analysis.

This tutorial uses data from The Meteoritical Society via the [NASA Data Portal ↗](https://catalog.data.gov/dataset/meteorite-landings). You can follow along on your own Preparation instance with this sample dataset:

[Download meteorite\_landings\_raw](/docs/resources/foundry/preparation/meteorite_landings_raw.csv)

This dataset contains raw data about meteorites that have been found on Earth.

The dataset includes name, mass, classification, and other identifying information for each meteorite, along with the year it was discovered and coordinates of where it was found.

We recommend opening the CSV to review the data before [uploading into Foundry](/docs/foundry/compass/manually-upload-data/).

## [](#1-create-a-preparation)1\. Create a preparation

We will get started by creating a new preparation.

1.  First, upload the `meteorite_landings_raw.csv` file into Foundry.
    
2.  Then, navigate to the `meteorite_landings_raw` dataset, right-click, and choose **Clean in Preparation**.
    

This creates a new [preparation](/docs/foundry/preparation/overview/). You should save your preparation with a meaningful name to make it easier to find again in your files.

3.  Finally, click **Save** and choose a name and save location for the preparation.

Preparations that you create and do not explicitly save are stored by default in **Files > .auto-save**.

## [](#2-clean-data)2\. Clean data

Now, review the dataset and identify and fix any data quality issues you find.

### [](#trim-whitespace)Trim whitespace

1.  First, click on the **name** column in the table:

![](/docs/resources/foundry/preparation/tutorial_table_namecol.png)

The panels below will show some information about the data in the column: statistics, charts, etc:

![](/docs/resources/foundry/preparation/tutorial_namecol.png)

You can see from the statistics panel that some of the values have been flagged as **Needs trim**, which means that there is extraneous whitespace at the beginning or end of the value.

2.  Hover over the pink lightbulb, and click the **Trim whitespace** button to fix this issue.

![](/docs/resources/foundry/preparation/tutorial_namecol_trim.png)

After the column statistics refresh, you should now see that the **Needs trim** count is now zero, and the column has been cleaned successfully. You will also see the **Trim whitespace** change added to the **Dataset Changes** list on the right side of the screen:

![](/docs/resources/foundry/preparation/tutorial_changes_trimname.png)

### [](#transform-year-column-to-a-date)Transform `year` column to a date

Now, move on to the **year** column. You can see in the table that the data type of the column is **Timestamp**. However, we want it to just be a **Date**.

1.  First, click the **Change type** button and choose **Date (whole days)** from the dropdown list.
    
2.  Click the **Change type** button.
    

![](/docs/resources/foundry/preparation/actions_changetypetodate.png)

### [](#set-geolocation-values-to-null)Set geolocation values to `null`

Finally, look at the **GeoLocation** column. You will see in the histogram that a large number of rows have a value of **(0.000000,0.000000)**, which is not a valid geolocation.

![](/docs/resources/foundry/preparation/tutorial_geolocationcol_values.png)

Fix these values by setting them to `null`.

1.  First, select the **(0.000000, 0.000000)** value in the histogram.
2.  Next, click the **New value** action under **Change data (for selected rows)**.
3.  Finally, enter `/NULL` in the text box, and click **Apply** to set these values to `null`.

![](/docs/resources/foundry/preparation/actions_newvalue_null.png)

## [](#3-save-a-cleaned-version-of-a-dataset)3\. Save a cleaned version of a dataset

Now that we have cleaned up data quality issues, we can save a new, cleaned version of this dataset.

1.  First, click the **Save as dataset** button at the top of the screen.
2.  Then, choose a name and location for the new cleaned dataset. A pop-up will appear indicating that the new dataset is being built.

![](/docs/resources/foundry/preparation/tutorial_building.png)

There will be a link to the new dataset indicated by **Output:**. As you make changes to the preparation, you can update the output dataset using the **Update** button.

To try out the results of your cleaning in Contour without having to save a new dataset, click the **Analyze** button at the top of the screen.

[←

PREVIOUSGetting started

](/docs/foundry/preparation/getting-started/)

[

NEXTProject references

→](/docs/foundry/preparation/project-references/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
