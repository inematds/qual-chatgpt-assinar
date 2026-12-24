# Build Plano pelo Uso

You’ll build a local comparison tool for personal ChatGPT plans. It takes a month of your usage, distinguishes numerical caps from account-specific limits, and lists the options by price.

```mermaid
flowchart LR
  T["Reviewed official table"] --> J["Local data"]
  F["30 days of usage"] --> C["Compare by plan"]
  J --> C
  C --> R["Cheapest option and limits to verify"]
```

## Requirements

A browser with JavaScript. Use Git to copy the files, Python 3 to generate the local table, and Node.js 18 or later to run the tests. Setup is free and requires no service account. Tested on Linux on 23/12/2026.

## Minimal file tree

```text
kit/
  index.html          Form and help
  planos.json         Editable official data
  planos.js           Generated copy that loads without a server
  atualizar-dados.py  Generates the local copy
  calcular.js         Plan comparison rules
  interface.js        Displays calculation results in the browser
tests/
  calcular.test.js    Automated test cases
```

## From an empty folder to your first calculation

1. 🧠 In an empty folder, copy the kit and test suite files.

   ```bash
   git clone https://github.com/inematds/qual-chatgpt-assinar.git fonte
   cp -R fonte/kit fonte/tests fonte/guia .
   ```

   Check with `ls kit/planos.json tests/calcular.test.js`. Both files should appear.

2. 🧠 Read the sources listed in [planos.json](kit/planos.json). To update the snapshot, review the sources again and then change the date. Use monthly prices from a single market. Treat any limit without a published unit as variable, and preserve the time window for caps measured in hours.

   Optional prompt for the AI

   > Compare this file with the official pages listed in it. List the prices and limits that have changed, and identify the passage in the source that supports each change. Leave limits without a published quantity unspecified. Ask me to review the changes before editing the data.

3. ⚙️ Generate the copy the browser loads locally.

   ```bash
   python3 kit/atualizar-dados.py
   node --check kit/planos.js
   ```

   Both commands should finish without errors. The [atualizar-dados.py](kit/atualizar-dados.py) script updates `kit/planos.js`.

4. ⚙️ Check the rules.

   ```bash
   node --test tests/calcular.test.js
   ```

   As of 23/12/2026, all 12 test cases should pass. The logic in [calcular.js](kit/calcular.js) excludes plans that lack a required feature or whose caps your usage exceeds. The results still show limits that need confirmation. [interface.js](kit/interface.js) explains each decision.

5. 🧠 Open `kit/index.html` in your browser. Enter 120 regular messages and leave everything else at zero. Expect Free. With 12 files in a month and a peak of 4 within 24 hours, expect to exceed the Free cap, with Go as the first plan to check. Use “Limpar” (Clear) to start over.

## Maintenance

Review the table manually whenever OpenAI changes its plans. Use the Git history to compare the two versions of the table, then run the test suite. The interface ignores fields you leave at zero. If you use several files in a single day, open the peak usage field and enter the highest count within any 24-hour period.

To create a version for another market, confirm local prices and identify which features are available there before sorting the plans by price. Keep a record of the new table’s source and date.