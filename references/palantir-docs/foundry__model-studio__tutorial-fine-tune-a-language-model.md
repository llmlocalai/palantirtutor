<!-- source: https://www.palantir.com/docs/foundry/model-studio/tutorial-fine-tune-a-language-model/ | fetched: 2026-12-11 -->
# [](#fine-tune-a-language-model-in-model-studio)Fine-tune a language model in Model Studio

This tutorial covers how to fine-tune a language model in Model Studio and evaluate the model in AIP Evals. Specifically, you will use pre-labeled support tickets for training and validation, then fine-tune a model to recommend next steps for the tickets. At the end of this tutorial, you will have an example fine-tuned model and evaluation suite that enables you to compare your model with reference scores from untuned models.

## [](#prerequisites)Prerequisites

You will need a project with a [GPU resource queue](/docs/foundry/resource-management/resource-queues/), access to a supported base model, and the **Fine-tune an existing language model** option in Model Studio. To use the trained model in AIP Logic, an enrollment administrator must also [register the model](/docs/foundry/aip/model-studio-backed-models/).

## [](#tutorial-scenario)Tutorial scenario

You are working for a clothing retailer that is hoping to optimize its returns process. Assume a customer received the wrong fleece and wants a refund for a belt from the same order; the returns agent needs a next step for each item. In this tutorial, you will fine-tune Gemma to read a support ticket, apply the store's policy, and recommend an action for each affected item. You will score its recommendations on held-out tickets and compare them with results from two untuned Gemma models.

## [](#prepare-the-conversations)Prepare the conversations

[Download the retail return cases (ZIP)](/docs/resources/foundry/model-studio/retail-return-cases.zip) and extract `return-cases.csv`. Create a dataset in your project and [upload the CSV](/docs/foundry/dataset-preview/overview/#upload-files-manually). The tickets and store policy are fictional.

Each row contains the store policy in `system_prompt`, the ticket in `prompt`, and the labeled recommendation in `expected_action`. The ticket includes the customer's message, days since delivery, order lines, available variants, and the item IDs with photo evidence. The model must distinguish a warehouse error from a customer's change of mind. For example, suppose a warehouse shipped the wrong fleece four days ago and the customer has only uploaded a photo of the belt. The agent needs to request a photo of the fleece. If the customer also asks to return the regularly priced belt, they can return it for a refund.

Copied!

`1 2 3 4`
`[   {"item_id": "712", "action": "REQUEST_PHOTO"},   {"item_id": "227", "action": "AUTHORIZE_RETURN"} ]`

The `split` column assigns 2,800 tickets to training, 96 to validation, and 160 to the final evaluation. Products and customer phrases differ across splits. Training tickets come in pairs where a policy-relevant detail changes, such as which line has a photo. The optional `decision_evidence` annotation records why each training item receives its action. Pass it as assistant reasoning during training. At evaluation time, the model receives only the policy and the ticket.

In a [Python transforms repository](/docs/foundry/transforms-python/getting-started/), open **Libraries** and add `model-studio-lm-finetuning` from a [package repository available to your project](/docs/foundry/transforms-python/use-python-libraries/). Set the input path below to the uploaded dataset and choose paths in your project for the three outputs.

Copied!

`1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33`
`import polars as pl from model_studio_lm_finetuning import AssistantMessage, SystemMessage, UserMessage from model_studio_lm_finetuning.sft import SFTDataset, SFTExample from transforms.api import Input, Output, transform   @transform.using(     cases=Input("/path/to/labeled_cases"),     training=Output("/path/to/training_conversations"),     validation=Output("/path/to/validation_conversations"),     held_out=Output("/path/to/held_out_cases"), ) def prepare(cases, training, validation, held_out):     rows = cases.polars().filter(         pl.col("prompt").str.strip_chars().ne("") & pl.col("expected_action").str.strip_chars().ne("")     )     for split, output in [("train", training), ("validation", validation)]:         examples = [             SFTExample.create([                 SystemMessage.create(row["system_prompt"]),                 UserMessage.create(row["prompt"]),                 AssistantMessage.create(                     row["expected_action"], reasoning_content=row["decision_evidence"] or None                 ),             ])             for row in rows.filter(pl.col("split") == split).iter_rows(named=True)         ]         SFTDataset.from_examples(examples).write_to_dataset(output)      held_out.write_table(         rows.filter(pl.col("split") == "test")         .select("case_id", "prompt", "system_prompt", "expected_action")     )`

Build the outputs. In Dataset Preview, expand a training conversation. The user message should contain the ticket. The assistant message should contain the expected return plan in its content field and the evidence for that plan in its reasoning field.

## [](#configure-and-train-the-model)Configure and train the model

1.  In your project, create a **Model studio**. Choose **Fine-tune an existing language model**, select **Supervised fine-tuning (SFT)**, and name the output model.
    
      
      
    ![The training method selector shows supervised fine-tuning selected.](/docs/resources/foundry/model-studio/fine-tuning-method.png)  
      
    
2.  Under **Inputs**, select **Conversations** and choose your training dataset. Map **Messages** to `messages`. If the dataset contains function tools, map **Tool definitions** to `tools`. Expand **Validation dataset** and choose the validation conversations.
    
      
      
    ![The Messages and Tool definitions inputs map to the messages and tools dataset columns.](/docs/resources/foundry/model-studio/fine-tuning-message-mapping.png)  
      
    
3.  Under **Training configuration**, choose **Gemma 4 E4B** to reproduce the reference run. Set **Model weight precision** to **4-bit**, **Training epochs** to `2`, **Learning rate** to `0.0002`, **Batch size per training device** to `4`, **Gradient accumulation steps** to `2`, and **Maximum sequence length (tokens)** to `2048`. Under **LoRA configuration**, set **Rank** to `8`, **Alpha** to `16`, and **Target modules** to **All linear layers**.
    
      
      
    ![The LoRA configuration panel shows adapter rank, target modules, and alpha.](/docs/resources/foundry/model-studio/fine-tuning-lora-settings.png)  
      
    
4.  Under **Resource configuration**, select a GPU available to the project. Review the output model, then select **Start training run**. In **Review configuration**, give this configuration version a name you can recognize when comparing runs, then select **Start training run**.
    
5.  In **Recent training runs**, select the completed run. Open **View experiment** to inspect the training and validation metrics. Open the output model version from the same run.
    
      
      
    ![The completed training run links to the return authorization Gemma model, its experiment, and registration in AIP.](/docs/resources/foundry/model-studio/fine-tuning-completed-run.png)  
      
    

## [](#evaluate-the-model-in-a-workflow)Evaluate the model in a workflow

1.  [Deploy and register the trained version from the model asset's main branch](/docs/foundry/aip/model-studio-backed-models/). In [AIP Logic](/docs/foundry/logic/overview/), create a function with a string input named `returnCase` and a model input named `evaluationModel`. The function returns the recommended plan as a string.
    
2.  Add a **Use LLM** block with a **String** output. In the model selector, [choose the `evaluationModel` input](/docs/foundry/aip-evals/experiments/#prepare-your-function). Copy the store policy from `system_prompt` into the system message and insert `returnCase` as the user message.
    
      
      
    ![The Use LLM block uses returnCase for the initial user message and evaluationModel for the model.](/docs/resources/foundry/model-studio/fine-tuning-model-binding.png)  
      
    
3.  Under **Model settings**, set **Prompting strategy** to **Single completion**. Open the settings next to the selector and turn off **Allow corrections** so the evaluator scores the model's first response. Return the block's response as the function output and publish the function.
    
      
      
    ![The Logic block uses the Single completion prompting strategy with Allow corrections turned off.](/docs/resources/foundry/model-studio/fine-tuning-single-completion.png)  
      
    
4.  In a [Python functions repository](/docs/foundry/functions/python-getting-started/), paste the following code into `my_function.py` and publish both evaluation functions.
    
    Copied!
    
    `1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46`
    `import json  from functions.api import function   def _plan(text: str):     text = text.strip()     if text.startswith("```") and text.endswith("```"):         text = text.partition("\n")[2][:-3].strip()     try:         value = json.loads(text)     except ValueError:         return None     if isinstance(value, dict) and len(value) == 1 and next(iter(value)) in {"items", "actions", "plan"}:         value = next(iter(value.values()))     if not isinstance(value, list):         return None      actions = {}     for line in value:         if not isinstance(line, dict):             return None         item = line.get("item_id")         action = line.get("action")         replacement = line.get("replacement_id")         if not isinstance(item, str) or item in actions or not isinstance(action, str):             return None         if replacement is not None and not isinstance(replacement, str):             return None         actions[item] = (action.strip().upper(), replacement or None)     return actions   @function def return_plan_correct(actual: str, expected: str) -> bool:     """Check the affected items, action for each item, and exact exchange variants."""     target = _plan(expected)     return bool(target) and _plan(actual) == target   @function def affected_items_correct(actual: str, expected: str) -> bool:     """Check whether the recommendation covers exactly the affected original items."""     target = _plan(expected)     proposed = _plan(actual)     return bool(target) and proposed is not None and proposed.keys() == target.keys()`
    
5.  In Ontology Manager, [create an object type](/docs/foundry/object-link-types/create-object-type/#create-a-new-object-type-with-the-helper) backed by the `held_out_cases` dataset. Use `case_id` as the primary key and title key so each ticket appears under its case ID. Include `prompt` and `expected_action` as string properties.
    
6.  [Create an AIP Evals suite](/docs/foundry/aip-evals/create-suite/) for the published Logic function. Under **Modify columns**, configure two string test parameters named `returnCase` and `expectedAction`.
    
7.  Select [**Add test cases > Object set**](/docs/foundry/aip-evals/create-suite/#object-set-test-cases), then **Inline** and **Dynamic object set**. Choose the held-out object type and leave it unfiltered to include every ticket. Map `prompt` to `returnCase` and `expected_action` to `expectedAction`. Verify that the suite contains 160 cases.
    
8.  Add the two [custom evaluation functions](/docs/foundry/aip-evals/create-suite/#custom-evaluation-functions). For each evaluator, map `actual` to the Logic output and `expected` to `expectedAction`.
    
9.  Open the [run configuration](/docs/foundry/aip-evals/run-suite/#input-mapping) and select the published function version. Map the function's `returnCase` input to the `returnCase` test parameter. For `evaluationModel`, select **Switch to static value** and choose your registered fine-tuned model. Run the suite. To compare with an untuned model available in your enrollment, change only `evaluationModel` and run the same suite again.
    
10.  In **Results**, open **Test cases** and select the fine-tuned run. The **Target inputs** columns show which model and ticket each case used.
     
       
       
     ![The fine-tuned Gemma 4 E4B run shows the registered model, the return ticket, and both evaluator scores for each case.](/docs/resources/foundry/model-studio/fine-tuning-evaluation-results.png)  
       
     

**Return plan correct** checks the action and exchange variant for every affected item. **Affected items correct** checks whether the model included exactly the items the customer wants help with. Both evaluators accept differences in JSON formatting and item order. Inspect tickets where the recommendation differs from the expected plan. A returns agent reviews the recommendation before issuing a refund or replacement.

## [](#compare-your-results)Compare your results

Compare your **Return plan correct** score with these reference results on the 160 held-out tickets generated from the fictional store policy. Each model received the same policy and tickets at temperature zero.

Model

Correct return plans

Accuracy

Untuned Gemma 4 E4B

137/160

85.6%

Untuned Gemma 4 31B (hosted)

152/160

95.0%

Fine-tuned Gemma 4 E4B

157/160

98.1%

The two E4B deployments used the same 4-bit base model. Fine-tuning corrected 20 plans and preserved all 137 that untuned E4B got right. On these tickets, fine-tuned E4B also produced five more correct plans than untuned 31B.

To see what changed, find `test-0009` in the held-out dataset. The customer wants to return a pair of running shoes and reports receiving the wrong face cream. Untuned E4B authorized the shoe return. Fine-tuned E4B also requested a photo of the face cream, which the policy requires before the agent can approve a replacement.

[←

PREVIOUSConfiguration / Compute resources

](/docs/foundry/model-studio/configuration-compute-resources/)

[

NEXTTroubleshooting

→](/docs/foundry/model-studio/troubleshooting/)

© 2026 Palantir Technologies Inc. All rights reserved.

[Cookies Statement ↗](https://www.palantir.com/cookie-statement/)[Privacy Statement ↗](https://www.palantir.com/privacy-and-security/)[Terms of Use ↗](https://www.palantir.com/terms-and-conditions/)
