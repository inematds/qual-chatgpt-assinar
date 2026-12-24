const { test } = require('node:test');
const assert = require('node:assert/strict');
const tabela = require('../kit/planos.json');
const { comparar } = require('../kit/calcular.js');
const base = { mensagens: 0, imagens: 0, voz: 0, agente: 0, arquivos: 0 };

test('sem uso dispensa a assinatura', () => {
  assert.equal(comparar(tabela, base).semUso, true);
});
test('texto cotidiano tem Free como opção mais barata', () => {
  assert.equal(comparar(tabela, { ...base, mensagens: 1000 }).confirmado.id, 'free');
});
test('3 arquivos no período ficam no teto nominal do Free', () => {
  assert.equal(comparar(tabela, { ...base, arquivos: 3 }).confirmado.id, 'free');
});
test('12 arquivos distribuídos respeitam o teto informado', () => {
  assert.equal(comparar(tabela, { ...base, arquivos: 12, picoArquivos: 3 }).confirmado.id, 'free');
});
test('mais de 3 arquivos sem pico pede confirmação', () => {
  const resultado = comparar(tabela, { ...base, arquivos: 12 });
  assert.equal(resultado.candidato.itens.arquivos, 'pico');
  assert.equal(resultado.confirmado, undefined);
});
test('um pico de 4 arquivos elimina Free e deixa Go para conferir', () => {
  const resultado = comparar(tabela, { ...base, arquivos: 12, picoArquivos: 4 });
  assert.equal(resultado.planos[0].itens.arquivos, 'excede');
  assert.equal(resultado.candidato.id, 'go');
  const concentrado = comparar(tabela, { ...base, arquivos: 700, picoArquivos: 641 });
  assert.equal(concentrado.candidato, undefined);
  assert.equal(comparar(tabela, { ...base, arquivos: 100, picoArquivos3h: 81 }).candidato, undefined);
  assert.equal(comparar(tabela, { ...base, arquivos: 100, picoArquivos3h: 80 }).candidato.id, 'go');
});
test('voz com pico de até 180 min cobre o teto do Go; Free segue com cota variável', () => {
  const resultado = comparar(tabela, { ...base, voz: 400, picoVoz: 180 });
  assert.equal(resultado.candidato.id, 'free');
  assert.equal(resultado.confirmado.id, 'go');
});
test('voz com pico superior a 180 min elimina Go', () => {
  assert.equal(comparar(tabela, { ...base, voz: 300, picoVoz: 181 }).planos[1].itens.voz, 'excede');
  assert.equal(comparar(tabela, { ...base, voz: 5500 }).planos[1].itens.voz, 'excede');
});
test('Dots exige Plus ou superior e não promete uma franquia por tarefa', () => {
  const resultado = comparar(tabela, { ...base, agente: 2 });
  assert.equal(resultado.planos[0].itens.agente, 'ausente');
  assert.equal(resultado.candidato.id, 'plus');
  assert.equal(resultado.confirmado, undefined);
});
test('imagens deixam a quantidade em aberto para todos os planos', () => {
  assert.ok(comparar(tabela, { ...base, imagens: 500 }).planos.every(p => p.status === 'verificar'));
});
test('critério de preço é independente da ordem da tabela', () => {
  const invertida = { ...tabela, planos: [...tabela.planos].reverse() };
  assert.equal(comparar(invertida, { ...base, mensagens: 20 }).confirmado.id, 'free');
});
test('rejeita sinais, decimais, vazios e pico maior que o total', () => {
  for (const valor of [-1, '2.3', '', '1e3', NaN]) {
    assert.throws(() => comparar(tabela, { ...base, mensagens: valor }), /mensagens/);
  }
  assert.throws(() => comparar(tabela, { ...base, voz: 20, picoVoz: 30 }), /picoVoz/);
  assert.throws(() => comparar(tabela, { ...base, arquivos: 10, picoArquivos: 0 }), /picoArquivos/);
  assert.throws(() => comparar(tabela, {
    ...base, arquivos: 150, picoArquivos: 130, picoArquivos3h: 12
  }), /picoArquivos3h/);
});
