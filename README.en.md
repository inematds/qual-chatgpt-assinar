# Which ChatGPT plan should you subscribe to?

[![Which ChatGPT plan should you subscribe to?](guia/assets/banner-en.jpg)](https://inematds.github.io/qual-chatgpt-assinar/guia/en/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## What it is

You want to know whether it’s worth continuing to pay for ChatGPT. Plano pelo Uso is a calculator for people with a personal account. It compares how much you use text, images, voice, proactive tasks, and files over 30 days. The result shows the cheapest plan based on published limits or tells you where to check a quota. Just open it in your browser.

- [User guide](https://inematds.github.io/qual-chatgpt-assinar/guia/en/)
- [Open the calculator (in Portuguese)](https://inematds.github.io/qual-chatgpt-assinar/kit/)
- [Build from scratch](PLAYBOOK.en.md)
- 🎬 For the video, check the Videos section of the guide.
- 🎬 Video: [Your usage decides your ChatGPT plan](https://www.youtube.com/watch?v=pXykchkKZpA) (explainer, 2 min 42 s, in Portuguese)
- 🎬 Video: [Do your studies call for a paid ChatGPT plan?](https://www.youtube.com/watch?v=Ne3IJXKWtiI) (Short, 48 s, in Portuguese)

## Ask your AI

> Read this kit and help me estimate my use of standard text, images, voice, Dots, and files over 30 days. List my peak 24-hour voice and file usage separately. Tell me which values to enter in the calculator and which quotas to check in my account. Ask only for usage counts.

## How much it costs

The guide and the calculator are free, with no usage charges. You only pay if you decide to subscribe: as of 12/23/2026, in the US, plans ranged from $0 (Free) to $500 per month. Check the price for your region on the official website.

- **🧠 AI:** Optional: you paste the ready-made prompt into your AI and it helps you estimate your usage over 30 days. The conversation counts toward your plan's limit.
- **⚙️ Software, no AI:** The calculator runs in your browser. It compares plans and prices without using AI and without sending anything you type.

## What’s in the kit

This kit helps you decide whether paying for ChatGPT is worth it based on your usage.

- **Browser-based calculator.** Evaluates all five activities and compares plans to find the lowest price.
- **Dated table of official data.** Brings together prices, published limits, and sources you can check.
- **Free alternatives.** The calculator suggests Gemini Free and Claude Free so you can try the same task.
- **Playbook and tests.** Let you rebuild the calculation and update the table.

## Based on official data

Sources checked on **23/12/2026**. Monthly reference prices are for the US, in US dollars. The price shown in your region may vary.

| Plan | USD/month |
| --- | ---: |
| Free | 0 |
| Go | 8 |
| Plus | 20 |
| Pro 100 | 100 |
| Pro 200 | 200 |
| Pro 500 | 500 |

- Pricing and features, including the personal tier with Dots. [Plan comparison](https://chatgpt.com/pricing/) · [Pro tiers](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers) · [Dots](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)
- OpenAI lists 3 files per day on Free and 180 minutes of voice in 24 hours on Go for audio on the web and mobile. The upload rate may drop during peak demand. [Files](https://help.openai.com/en/articles/8555545-uploading-files-audio-and-videos-to-chatgpt) · [Voice](https://help.openai.com/en/articles/20001274-chatgpt-voice) Paid plans have a general ceiling of up to 80 file uploads in 3 hours. Usage below that ceiling still depends on the quota for your account.
- OpenAI uses shared usage limits for eligible Plus and Pro plans. The usage percentage does not correspond to a fixed number of images, advanced messages, tasks, or minutes. [Shared usage limits](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)
- Free options for writing, asking questions, and summarizing. Use the same task to compare them. [Gemini](https://gemini.google/subscriptions/) · [Claude](https://claude.com/pricing)
- Billing in Brazil and other markets. [Multicurrency billing](https://help.openai.com/en/articles/10421635-multi-currency-billing)

## Technical setup

Open the calculator online, or download the repository and open `kit/index.html` as a local file. The page runs the calculation in your browser without sending or storing the values you enter. The calculator interface is in Portuguese. [Open the online calculator](https://inematds.github.io/qual-chatgpt-assinar/kit/)

- `kit/planos.json` is the editable source for the official data. `kit/atualizar-dados.py` updates the copy the browser reads.
- `kit/calcular.js` validates inputs and compares features, peak usage, and prices. `kit/interface.js` displays the result.
- `tests/calcular.test.js` covers zero usage, standard text, unknown quotas, plans that lack a feature, daily limits, and invalid values.

On Linux, 12 automated tests passed on 23/12/2026. The assessment was based on documentation, without testing or subscribing to the plans.

## The process from start to finish

1. 🧠 For the local version, run `git clone https://github.com/inematds/qual-chatgpt-assinar.git` and `cd qual-chatgpt-assinar`.
2. 🧠 Open `kit/index.html` in your browser. Compare your usage over 30 days. Check variable quotas and local pricing in your account.
3. ⚙️ To maintain the table, review the official pages, edit `kit/planos.json`, and run `python3 kit/atualizar-dados.py`.
4. ⚙️ Run `node --test tests/calcular.test.js` with Node.js 18 or later. If an official limit has changed, review the relevant test cases and update their expected results.
5. 🧠 Follow the playbook to rebuild the kit. The guide contains the roadmap, and this repository contains the working kit. [Playbook](PLAYBOOK.en.md) · [Roadmap in the guide](https://inematds.github.io/qual-chatgpt-assinar/guia/en/#passos)
