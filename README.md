# Qual ChatGPT assinar?

[![Qual ChatGPT assinar?](guia/assets/banner.jpg)](https://inematds.github.io/qual-chatgpt-assinar/guia/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## O que é

Você quer saber se vale continuar pagando pelo ChatGPT. Plano pelo Uso é uma calculadora para quem tem uma conta pessoal. Ela compara o volume de texto, imagens, voz, tarefas proativas e arquivos que você usa em 30 dias. O resultado mostra o plano mais barato de acordo com os limites publicados ou indica onde conferir uma cota. Basta abrir no navegador.

- [Guia de uso](https://inematds.github.io/qual-chatgpt-assinar/guia/)
- [Abra a calculadora](https://inematds.github.io/qual-chatgpt-assinar/kit/)
- [Construir do zero](PLAYBOOK.md)
- 🎬 Vídeo: acompanhe a seção Vídeos do guia.
- 🎬 Vídeo: [Seu uso decide o plano do ChatGPT](https://www.youtube.com/watch?v=pXykchkKZpA) (explicativo, 2 min 42 s)
- 🎬 Vídeo: [Seu estudo pede um plano pago do ChatGPT?](https://www.youtube.com/watch?v=Ne3IJXKWtiI) (Short, 48 s)

## Peça para a sua IA

> Leia este kit e me ajude a estimar o meu uso de texto comum, imagens, voz, Dots e arquivos em 30 dias. Separe o pico de voz e de arquivos em 24 horas. Diga quais valores digitar na calculadora e quais cotas conferir na conta. Peça apenas contagens de uso.

## Quanto custa

O guia e a calculadora são gratuitos, sem cobrança por uso. Você só paga se decidir assinar: em 23/12/2026, nos EUA, os planos iam de US$ 0 (Free) a US$ 500 por mês. Confira o preço da sua região no site oficial.

- **🧠 IA:** Opcional: você cola o pedido pronto na sua IA e ela ajuda a estimar seu uso de 30 dias. A conversa conta no limite do seu plano.
- **⚙️ Programa, sem IA:** A calculadora roda no seu navegador. Ela compara planos e preços sem usar IA e sem enviar o que você digita.

## O que vem no kit

Este kit serve para você decidir se vale pagar pelo ChatGPT com base no seu uso.

- **Calculadora no navegador.** Avalia as cinco atividades e compara planos pelo menor preço.
- **Tabela oficial datada.** Reúne preços, limites publicados e fontes que você pode conferir.
- **Alternativas gratuitas.** A calculadora aponta Gemini Free e Claude Free para experimentar a mesma tarefa.
- **Playbook e testes.** Permitem reconstruir o cálculo e atualizar a tabela.

## Baseado em dados oficiais

Consulta de **23/12/2026**. Valores mensais de referência nos EUA, em dólares. O valor exibido na sua região pode variar.

| Plano | USD/mês |
| --- | ---: |
| Free | 0 |
| Go | 8 |
| Plus | 20 |
| Pro 100 | 100 |
| Pro 200 | 200 |
| Pro 500 | 500 |

- Preços e recursos, incluindo a faixa pessoal com Dots. [Tabela de planos](https://chatgpt.com/pricing/) · [Faixas Pro](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers) · [Dots](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)
- A OpenAI publica 3 arquivos por dia no Free e 180 minutos de voz em 24 horas no Go, para áudio no site e celular. A taxa de envio pode cair no pico de demanda. [Arquivos](https://help.openai.com/en/articles/8555545-uploading-files-audio-and-videos-to-chatgpt) · [Voz](https://help.openai.com/en/articles/20001274-chatgpt-voice) Há um teto geral de até 80 arquivos em 3 horas nos planos pagos. Sem informação por conta, o volume abaixo desse teto continua sujeito à cota disponível.
- A OpenAI usa franquias compartilhadas em Plus elegível e Pro. O percentual de uso não corresponde a um número fixo de imagens, mensagens avançadas, tarefas ou minutos. [Franquia compartilhada](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)
- Opções gratuitas para escrita, perguntas e resumos. Use a mesma tarefa para comparar. [Gemini](https://gemini.google/subscriptions/) · [Claude](https://claude.com/pricing)
- Cobrança no Brasil e em outros mercados. [Faturamento em múltiplas moedas](https://help.openai.com/pt-br/articles/10421635-multicurrency-billing)

## Instalação técnica

Abra [a calculadora online](https://inematds.github.io/qual-chatgpt-assinar/kit/) ou baixe o repositório e abra `kit/index.html` como um arquivo local. A página calcula no navegador sem enviar nem armazenar as quantidades digitadas. A interface da calculadora está em português.

- `kit/planos.json` é a fonte editável de dados oficiais. `kit/atualizar-dados.py` atualiza a cópia lida pelo navegador.
- `kit/calcular.js` valida as entradas, compara recursos, picos e preços. `kit/interface.js` apresenta o resultado.
- `tests/calcular.test.js` cobre ausência de uso, texto comum, cota desconhecida, plano sem recurso, tetos diários e valores inválidos.

Medição em Linux em 23/12/2026: 12 testes automáticos passaram. A avaliação usa documentação, sem testar ou assinar os planos.

## O processo, do início ao fim

1. 🧠 Para a versão local, execute `git clone https://github.com/inematds/qual-chatgpt-assinar.git` e `cd qual-chatgpt-assinar`.
2. 🧠 Abra `kit/index.html` no navegador. Compare o seu volume de 30 dias. Confira cotas variáveis e preço local na conta.
3. ⚙️ Para manter a tabela, revise as páginas oficiais, edite `kit/planos.json` e execute `python3 kit/atualizar-dados.py`.
4. ⚙️ Execute `node --test tests/calcular.test.js` com Node.js 18 ou posterior. Se um limite oficial mudou, confira os casos relacionados e atualize as expectativas correspondentes.
5. 🧠 Use o [playbook](PLAYBOOK.md) para repetir a montagem. O roadmap fica no [guia](https://inematds.github.io/qual-chatgpt-assinar/guia/#passos) e o kit funcional está neste repositório.
