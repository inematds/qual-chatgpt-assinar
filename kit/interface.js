'use strict';

const formulario = document.getElementById('uso');
const resultado = document.getElementById('resultado');
const conclusao = document.getElementById('conclusao');
const lista = document.getElementById('planos');
const erro = document.getElementById('erro');
const nomes = {
  mensagens: 'Texto comum', imagens: 'Imagens', voz: 'Voz', agente: 'Dots', arquivos: 'Arquivos'
};
const estados = {
  dentro: 'Dentro do acesso ou teto publicado',
  variavel: 'Confira a cota da conta',
  ausente: 'Indisponível no plano',
  pico: 'Informe o maior uso em 24 h',
  excede: 'Ultrapassa o teto publicado'
};
const precos = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: tabelaDePlanos.moeda });
const data = tabelaDePlanos.consultado.split('-').reverse().join('/');
document.getElementById('data').textContent =
  `Preços mensais de referência nos EUA · Consulta de ${data}. O preço cobrado pode variar no seu país.`;

const nomesFontes = {
  precos: 'Planos e preços da OpenAI', pro: 'Faixas Pro', voz: 'Limites de voz',
  arquivos: 'Limites de envio de arquivos', dots: 'Disponibilidade do Dots'
};
for (const [chave, url] of Object.entries(tabelaDePlanos.fontes)) {
  const li = document.createElement('li');
  const link = document.createElement('a');
  link.href = url;
  link.textContent = nomesFontes[chave];
  li.append(link);
  document.getElementById('fontes').append(li);
}

function recomendacao({ semUso, candidato, confirmado }) {
  if (semUso) return 'Você informou zero uso. Pode dispensar a assinatura.';
  if (!candidato) return 'Nenhum plano da tabela atende aos requisitos informados.';
  if (confirmado?.id === candidato.id) {
    return `${candidato.nome} é a opção mais barata para o uso informado, pelos limites publicados. Veja os detalhes abaixo.`;
  }
  const inicio = `Comece verificando o ${candidato.nome}, a opção mais barata ainda possível.`;
  if (confirmado) {
    return `${inicio} O ${confirmado.nome} encaixa nos tetos publicados. Sem a cota do ${candidato.nome}, ainda não dá para saber qual é o mais barato.`;
  }
  return `${inicio} O volume informado inclui cotas variáveis ou picos que ainda precisam de confirmação.`;
}

function mostrarPlano(plano) {
  const cartao = document.createElement('article');
  const titulo = document.createElement('h3');
  const detalhes = document.createElement('ul');
  titulo.textContent = `${plano.nome} · ${precos.format(plano.preco)}/mês`;
  cartao.append(titulo);
  for (const [campo, status] of Object.entries(plano.itens)) {
    const detalhe = document.createElement('li');
    detalhe.textContent = `${nomes[campo]} — ${estados[status]}`;
    detalhes.append(detalhe);
  }
  if (detalhes.childElementCount) cartao.append(detalhes);
  return cartao;
}

formulario.addEventListener('submit', evento => {
  evento.preventDefault();
  erro.textContent = '';
  try {
    const comparacao = comparar(tabelaDePlanos, Object.fromEntries(new FormData(formulario)));
    conclusao.textContent = recomendacao(comparacao);
    lista.replaceChildren(...(comparacao.semUso ? [] : comparacao.planos.map(mostrarPlano)));
    resultado.hidden = false;
    document.getElementById('titulo-resultado').focus();
  } catch (falha) {
    resultado.hidden = true;
    const campo = formulario.elements.namedItem(falha.message);
    erro.textContent = 'Use números inteiros válidos. Confira se os picos de 3 h e 24 h são compatíveis entre si e com o uso total do mês.';
    if (campo) {
      const painel = campo.closest('details');
      if (painel) painel.open = true;
      campo.focus();
    }
  }
});

formulario.addEventListener('reset', () => {
  erro.textContent = '';
  resultado.hidden = true;
});

document.getElementById('campos-uso').disabled = false;
