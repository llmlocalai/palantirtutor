<!-- source: https://www.palantir.com/docs/foundry/model-studio/navigation/ | fetched: 2026-12-11 -->
# [](#navigation)Navigation

This page provides an overview of Model Studio's interface, navigation, and available controls.

## [](#set-up-a-model-studio)Set up a model studio

To set up a model studio, choose a trainer and an output [model](/docs/foundry/integrate-models/integrate-overview/). Select **Create a new model** to provide a name and location, or select **Use an existing model** to choose a model in the same project. An existing model must have no versions or have its latest version produced by this model studio.

You can set up your studio on `main` or a [global branch](/docs/foundry/model-studio/branching/). Use the branch selector in the application header to choose where to save your configuration and run training.

![Model Studio setup on the housing-test branch, with Regression selected and options to create a new model or use an existing model.](/docs/resources/foundry/model-studio/model-studio-setup-first-page-highlighted.png)

Selecting **Next** will bring you to the [configuration wizard](#configuration-wizard).

## [](#home-page)Home page

After successfully creating a model studio and launching a training run, you will be directed to the Model Studio home page. This page contains information about your model studio and provides links to access output models and experiments.

![The Model Studio home page.](/docs/resources/foundry/model-studio/model-studio-homepage-runs-table-and-navbar-actions-highlighted.png)

Select **Start training run** above the **Recent training runs** table to launch a build with the latest configuration on the selected branch. Select **Edit configuration** to open the [configuration wizard](#configuration-wizard). To view data lineage or set up a [build schedule](/docs/foundry/data-integration/schedules/), select **Explore data lineage** in the top navigation bar.

To [work on a global branch](/docs/foundry/model-studio/branching/), use the branch selector in the application header to choose the branch whose configuration and training runs you want to view. Select the **Changes** tab to compare the selected branch's configuration with `main`.

Select **Create new configuration** to open setup when no configuration is available on the selected branch or `main`. On protected `main` with an existing configuration, select **Edit configuration on new branch** to copy it to a new branch and open the editor.

Below the top navigation bar is a card that contains details about the output model, such as its name, path, and status. The icon to the right of the model name may appear yellow, indicating that source data has updated and the model is considered out of date.

### [](#training-runs)Training runs

From a successful fine-tuning run, open the output model to [deploy and register it in AIP](/docs/foundry/aip/model-studio-backed-models/).

The main section of the home page shows a list of training runs that were executed for the model studio.

![The Model Studio home page, with the "Recent training runs" table highlighted.](/docs/resources/foundry/model-studio/model-studio-homepage-runs-table-highlighted.png)

The table columns are as follows:

*   **Name:** The name of the configuration that was executed. The name can be set when editing the model studio configuration.
*   **Started at:** The time the training job was started.
*   **Status:** The status of the training job.
*   **Configuration version:** An incrementing number indicating what configuration version the training job was executed with. This number increments every time a change is made to the configuration.
*   **Build:** A link to the [build](/docs/foundry/data-integration/builds/) for that job.

Select a row in the table to reveal more details about that row in the [sidebar](#sidebar).

### [](#sidebar)Sidebar

The sidebar displays information about a selected run from the **Recent training runs** table. The top of the sidebar shows the name of the configuration that was executed, followed by the date of the training run. Below these, select the model name to open the produced model version, or select **View experiment** to open the run's experiment.

![The Model Studio sidebar with the model name and "View experiment" option highlighted.](/docs/resources/foundry/model-studio/model-studio-homepage-runs-sidebar-actions-highlighted.png)

The following information about the training run's configuration is also available:

*   **Inputs:** The [dataset inputs](/docs/foundry/model-studio/configuration-inputs/) and column mappings applied for the run's inputs.
*   **Parameters:** The parameters that were configured for the job.
*   **Resources:** The [compute resources](/docs/foundry/model-studio/configuration-compute-resources/) applied for the job.
*   **Changelog:** The optional **Description** entered in **Review configuration** when saving the configuration version.

For supported fine-tuning runs, the **Checkpoints** tab shows saved training progress. Use **Resume** to [continue an interrupted training run from the latest available checkpoint](/docs/foundry/model-studio/resume-training/).

## [](#configuration-wizard)Configuration wizard

The configuration wizard is used when creating or editing a model studio configuration, and will guide you through the model studio configuration steps. Each trainer has its own defined configuration options.

![The four configuration wizard steps, with Output selected and an existing housing price model chosen.](/docs/resources/foundry/model-studio/model-studio-wizard-steps-highlighted.png)

1.  **Inputs:** Define the [dataset inputs](/docs/foundry/model-studio/configuration-inputs/) that are needed for the trainer.
2.  **Training configuration:** Define the parameters needed for the training job. Each trainer will present its own options and display in-platform documentation for them.
3.  **Resource configuration:** Define the [vCPU and memory](/docs/foundry/model-studio/configuration-compute-resources/) resources for the training job.
4.  **Output:** When editing an existing configuration, keep the current output model, choose another compatible model, or create a new model. During initial setup, you select the output model before entering the wizard.

After completing the wizard, select **Start training run** to open **Review configuration**. Enter a **Version name** and an optional **Description** to explain the configuration or its changes, then select **Start training run** to save and launch on the selected branch.

If you are configuring a training run on protected `main`, the wizard instead offers **Start training run on new branch**. Create a branch, then complete **Review configuration** to save and launch on the new branch. Your wizard inputs are retained during branch creation.

![The Review configuration dialog with a version name, description, and Start training run button.](/docs/resources/foundry/model-studio/model-studio-wizard-review-config.png)

[←

PREVIOUSCore concepts

](/docs/foundry/model-studio/core-concepts/)

[

NEXTResume training

→](/docs/foundry/model-studio/resume-training/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
