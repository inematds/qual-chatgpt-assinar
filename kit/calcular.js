'use strict';

const campos = ['mensagens', 'imagens', 'voz', 'agente', 'arquivos'];
const picos = {
  picoVoz: { campo: 'voz', periodos: 30 },
  picoArquivos: { campo: 'arquivos', periodos: 30 },
  picoArquivos3h: { campo: 'arquivos', periodos: 240 }
};

function lerUso(dados) {
  const uso = {};
  for (const campo of [...campos, ...Object.keys(picos)]) {
    const valor = dados[campo];
    if (campo in picos && (valor === '' || valor == null)) {
      uso[campo] = null;
      continue;
    }
    if (typeof valor !== 'number' && (typeof valor !== 'string' || !/^\d+$/.test(valor))) {
      throw new Error(campo);
    }
    uso[campo] = Number(valor);
    if (!Number.isSafeInteger(uso[campo]) || uso[campo] < 0) throw new Error(campo);
  }
  for (const [pico, { campo, periodos }] of Object.entries(picos)) {
    if (uso[pico] != null && (uso[pico] > uso[campo] || uso[pico] < Math.ceil(uso[campo] / periodos))) {
      throw new Error(pico);
    }
  }
  if (uso.picoArquivos3h != null && uso.picoArquivos != null &&
    (uso.picoArquivos3h > uso.picoArquivos || uso.picoArquivos3h < Math.ceil(uso.picoArquivos / 8))) {
    throw new Error('picoArquivos3h');
  }
  return uso;
}

function avaliarCota(cota, campo, uso) {
  if (cota === 'ausente') return 'ausente';
  if (cota === 'variavel' || cota.maximo == null) return 'variavel';

  const quantidade = uso[campo];
  const dias = 30;
  const janelasPorDia = 24 / cota.janelaHoras;
  const picoDia = campo === 'voz' ? uso.picoVoz : uso.picoArquivos;
  const picoJanela = cota.janelaHoras === 24 ? picoDia : uso.picoArquivos3h;
  if (quantidade > cota.maximo * dias * janelasPorDia ||
    picoDia > cota.maximo * janelasPorDia || picoJanela > cota.maximo) {
    return 'excede';
  }
  if (cota.tipo === 'variavel') return 'variavel';
  if (quantidade <= cota.maximo || picoJanela != null) return 'dentro';
  return 'pico';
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
      itens[campo] = avaliarCota(plano[campo], campo, uso);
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
