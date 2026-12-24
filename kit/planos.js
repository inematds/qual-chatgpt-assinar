const tabelaDePlanos = {
  "consultado": "2026-12-23",
  "mercado": "US",
  "moeda": "USD",
  "fontes": {
    "precos": "https://chatgpt.com/pricing/",
    "pro": "https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers",
    "voz": "https://help.openai.com/en/articles/20001274-chatgpt-voice",
    "arquivos": "https://help.openai.com/en/articles/8555545-uploading-files-audio-and-videos-to-chatgpt",
    "dots": "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/"
  },
  "planos": [
    {
      "id": "free",
      "nome": "Free",
      "preco": 0,
      "texto": true,
      "imagens": "variavel",
      "voz": {
        "tipo": "variavel"
      },
      "agente": "ausente",
      "arquivos": {
        "tipo": "teto",
        "maximo": 3,
        "janelaHoras": 24
      }
    },
    {
      "id": "go",
      "nome": "Go",
      "preco": 8,
      "texto": true,
      "imagens": "variavel",
      "voz": {
        "tipo": "teto",
        "maximo": 180,
        "janelaHoras": 24
      },
      "agente": "ausente",
      "arquivos": {
        "tipo": "variavel",
        "maximo": 80,
        "janelaHoras": 3
      }
    },
    {
      "id": "plus",
      "nome": "Plus",
      "preco": 20,
      "texto": true,
      "imagens": "variavel",
      "voz": {
        "tipo": "variavel"
      },
      "agente": "variavel",
      "arquivos": {
        "tipo": "variavel",
        "maximo": 80,
        "janelaHoras": 3
      }
    },
    {
      "id": "pro100",
      "nome": "Pro 100",
      "preco": 100,
      "texto": true,
      "imagens": "variavel",
      "voz": {
        "tipo": "variavel"
      },
      "agente": "variavel",
      "arquivos": {
        "tipo": "variavel",
        "maximo": 80,
        "janelaHoras": 3
      }
    },
    {
      "id": "pro200",
      "nome": "Pro 200",
      "preco": 200,
      "texto": true,
      "imagens": "variavel",
      "voz": {
        "tipo": "variavel"
      },
      "agente": "variavel",
      "arquivos": {
        "tipo": "variavel",
        "maximo": 80,
        "janelaHoras": 3
      }
    },
    {
      "id": "pro500",
      "nome": "Pro 500",
      "preco": 500,
      "texto": true,
      "imagens": "variavel",
      "voz": {
        "tipo": "variavel"
      },
      "agente": "variavel",
      "arquivos": {
        "tipo": "variavel",
        "maximo": 80,
        "janelaHoras": 3
      }
    }
  ]
};
