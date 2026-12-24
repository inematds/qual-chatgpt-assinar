'use strict';

const campos = ['mensagens', 'imagens', 'voz', 'agente', 'arquivos'];
const picos = { voz: 'picoVoz', arquivos: 'picoArquivos' };

function lerUso(dados) {
  const uso = {};
  for (const campo of [...campos, ...Object.values(picos)]) {
    const valor = dados[campo];
    if (Object.values(picos).includes(campo) && (valor === '' || valor == null)) {
      uso[campo] = null;
      continue;
    }
    if (typeof valor !== 'number' && (typeof valor !== 'string' || !/^\d+$/.test(valor))) {
      throw new Error(campo);
    }
    uso[campo] = Number(valor);
    if (!Number.isSafeInteger(uso[campo]) || uso[campo] < 0) throw new Error(campo);
  }
  for (const [total, pico] of Object.entries(picos)) {
    if (uso[pico] != null && (uso[pico] > uso[total] || uso[pico] < Math.ceil(uso[total] / 30))) {
      throw new Error(pico);
    }
  }
  return uso;
}

function avaliarCota(cota, quantidade, pico) {
  if (cota === 'ausente') return 'ausente';
  if (cota === 'variavel' || cota.tipo === 'variavel') return 'variavel';
  if (quantidade <= cota.maximo) return 'dentro';
  if (Math.ceil(quantidade / 30) > cota.maximo) return 'excede';
  if (pico == null) return 'pico';
  return pico > cota.maximo ? 'excede' : 'dentro';
}

function comparar(tabela, dados) {
  const uso = lerUso(dados);
  const planos = [...tabela.planos].sort((a, b) => a.preco - b.preco).map(plano => {
    const itens = {};
    for (const campo of campos) {
      if (!uso[campo]) continue;
      if (campo === 'mensagens') {
        itens[campo] = plano.texto ? 'dentro' : 'ausente';
        continue;
      }
      itens[campo] = avaliarCota(plano[campo], uso[campo], uso[picos[campo]]);
    }
    const estados = Object.values(itens);
    const status = estados.some(e => e === 'ausente' || e === 'excede') ? 'fora'
      : estados.some(e => e !== 'dentro') ? 'verificar' : 'compativel';
    return { ...plano, itens, status };
  });
  return {
    semUso: campos.every(campo => uso[campo] === 0),
    planos,
    candidato: planos.find(plano => plano.status !== 'fora'),
    confirmado: planos.find(plano => plano.status === 'compativel')
  };
}

if (typeof module !== 'undefined') module.exports = { comparar };
