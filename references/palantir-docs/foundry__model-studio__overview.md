<!-- source: https://www.palantir.com/docs/foundry/model-studio/overview/ | fetched: 2026-12-11 -->
# [](#model-studio)Model Studio

Model Studio is Foundry's no-code model development tool. With Model Studio, users can choose a training task, select input datasets, and optionally configure parameters to train and deploy production-grade machine learning models without writing code.

![The Model Studio home page.](/docs/resources/foundry/model-studio/model-studio-homepage.png)

## [](#features)Features

*   **A streamlined point-and-click interface** for configuring model training jobs; no coding required.
*   **Built-in production-grade model trainers** tailored for common use cases such as time series forecasting, regression, and classification.
*   **Smart defaults and guided workflows** that empower you to get started quickly, even if you are new to machine learning.
*   **In-depth experiment tracking** with integrated performance metrics that allow you to monitor and refine your models with confidence.
*   **Resume interrupted fine-tuning runs** from [saved checkpoints](/docs/foundry/model-studio/resume-training/) in supported configurations.
*   **Full data lineage and secure access controls** built on top of the Palantir platform, ensuring transparency and security at every step.

## [](#workflow)Workflow

Building a model using Model Studio requires the following steps:

1.  **Choose your model trainer:** Built-in trainers support [time series forecasting](/docs/foundry/model-studio/trainers-timeseries-forecasting/), [regression](/docs/foundry/model-studio/trainers-regression/), [classification](/docs/foundry/model-studio/trainers-classification/), and language model fine-tuning.
2.  **Provide your data:** Choose the datasets to provide as training and optional testing data.
3.  **Configure your model:** Parameters are available for each trainer. You can choose to fine-tune the parameters or stick with the defaults.
4.  **Launch the build:** Launch the transform job and visualize training metrics in the [experiment](/docs/foundry/model-integration/experiments/) created at runtime.

For language model fine-tuning, choose a trainer based on the training data you have or can generate:

*   [Supervised fine-tuning (SFT)](/docs/foundry/model-studio/trainers-sft/): Use SFT when you have good examples, such as conversations or agent traces that show the behavior you want. The model learns to reproduce them.
*   [Direct preference optimization (DPO)](/docs/foundry/model-studio/trainers-dpo/): Use DPO when you can pair each good example with a worse response to the same prompt. The model learns to prefer the good response over the bad one.
*   [Group relative policy optimization (GRPO)](/docs/foundry/model-studio/trainers-grpo/): Use GRPO when you can reliably score an attempt, even without a correct answer to copy. The agent makes several attempts at each task, and the trainer favors the attempts that score higher than the others.

To run inference in a data pipeline, choose the path for your model.

*   For a **regression, classification, or forecasting model**, use [`ModelInput` in a Python transform](/docs/foundry/integrate-models/transform-model-input/) or a [trained model node in Pipeline Builder](/docs/foundry/pipeline-builder/transforms-trained-model/).
*   For a **fine-tuned language model**, first [deploy and register it in AIP](/docs/foundry/aip/model-studio-backed-models/). In a Python transform, pass the registered model RID to [`GenericChatCompletionLanguageModelInput`](/docs/foundry/integrate-models/language-models-generic-chat-completion/#model-selection-and-custom-models). In Pipeline Builder, add a [**Use LLM** node](/docs/foundry/pipeline-builder/pipeline-builder-llm/#select-a-model) and select your model from the **Registered** tab.

You can also [publish a model as a function](/docs/foundry/model-integration/functions-on-models/) or [package it in Marketplace](/docs/foundry/model-integration/marketplace-models/).

Model Studio training jobs can also be integrated with [build schedules](/docs/foundry/data-integration/schedules/) to automatically retrain the model whenever new data is available.

Ready to get started? See the [guided tutorial](/docs/foundry/model-integration/tutorial-train-model-studio/) or learn more about [Model Studio](/docs/foundry/model-studio/core-concepts/).

[←

PREVIOUSModels / API References / API: Generic chat completion

](/docs/foundry/integrate-models/language-models-generic-chat-completion/)

[

NEXTCore concepts

→](/docs/foundry/model-studio/core-concepts/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
