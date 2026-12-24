# Construir o Plano pelo Uso

Você vai montar um comparador local de planos pessoais do ChatGPT. Ele recebe o seu mês, separa o que tem um teto numérico do que depende da conta e lista as opções por preço.

```mermaid
flowchart LR
  T["Tabela oficial revisada"] --> J["Dados locais"]
  F["Uso de 30 dias"] --> C["Comparar por plano"]
  J --> C
  C --> R["Opção mais barata e cotas a conferir"]
```

## Requisitos

Navegador com JavaScript. Use Git para copiar os arquivos, Python 3 para gerar a tabela local e Node.js 18 ou posterior para os testes. A montagem custa zero e dispensa conta de serviço. Testada em Linux em 23/12/2026.

## Árvore mínima

```text
kit/
  index.html          Formulário e ajuda
  planos.json         Dados oficiais editáveis
  planos.js           Cópia gerada, carregada sem servidor
  atualizar-dados.py  Geração da cópia local
  calcular.js        Regras de comparação por plano
  interface.js       Apresentação do cálculo no navegador
tests/
  calcular.test.js   Casos automatizados
```

## Da pasta vazia ao cálculo

1. 🧠 Em uma pasta vazia, copie os arquivos do kit e da suíte.

   ```bash
   git clone https://github.com/inematds/qual-chatgpt-assinar.git fonte
   cp -R fonte/kit fonte/tests fonte/guia .
   ```

   Confira com `ls kit/planos.json tests/calcular.test.js`. Os dois arquivos devem aparecer.

2. 🧠 Leia as fontes em [planos.json](kit/planos.json). Para alterar o retrato, mude a data depois de repetir a consulta. Use o preço mensal de um único mercado. Trate como variável a cota sem unidade publicada e preserve a janela de tempo dos tetos medidos em horas.

   Pedido opcional para a IA:

   > Compare este arquivo com as páginas oficiais indicadas nele. Liste preços e limites que mudaram e diga de qual trecho da fonte cada mudança veio. Mantenha em aberto os limites sem quantidade publicada. Peça minha revisão antes de alterar os dados.

3. ⚙️ Gere a cópia que o navegador carrega localmente.

   ```bash
   python3 kit/atualizar-dados.py
   node --check kit/planos.js
   ```

   As duas etapas terminam sem erro. A geração de dados atualiza `kit/planos.js` a partir de [atualizar-dados.py](kit/atualizar-dados.py).

4. ⚙️ Confira as regras.

   ```bash
   node --test tests/calcular.test.js
   ```

   Esperado em 23/12/2026: 12 casos passam. A avaliação em [calcular.js](kit/calcular.js) retira planos sem recurso ou acima do teto e mantém no resultado as cotas que precisam de confirmação. [interface.js](kit/interface.js) explica cada decisão.

5. 🧠 Abra `kit/index.html` no navegador. Com 120 mensagens comuns e o resto em zero, espere Free. Com 12 arquivos no mês e pico de 4 em 24 horas, espere Free acima do teto e Go como primeiro plano a verificar. Use “Limpar” para recomeçar.

## Manutenção

Revise manualmente a tabela quando a OpenAI mudar os planos. Compare as duas tabelas com o histórico do Git e rode a suíte. A interface ignora os campos que você deixa em zero. Se você usa vários arquivos num único dia, abra o campo de picos e informe a maior contagem dentro de 24 horas.

Para criar uma versão para outro mercado, confirme os preços locais e separe as características disponíveis nesse mercado antes de ordená-las por preço. Conserve a origem e a data da nova tabela.
