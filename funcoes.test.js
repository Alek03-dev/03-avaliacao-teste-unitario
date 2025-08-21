const validacoes = require('./funcoes');

test('Verificar se o numero é par ou impar', function(){

  const numeroPar = validacoes.ehPar(8);
  const  numeroImpar = validacoes.ehPar(5);

  expect(numeroPar).toBe(true);
  expect(numeroImpar).toBe(false);
})

test('Verificar a quantidade de letras de uma palavra', function(){

  const palavraCincoMais = validacoes.temMaisDeCincoLetras('quadro');
  const  palavraComMenos = validacoes.temMaisDeCincoLetras('você');

  expect(palavraCincoMais).toBe(true);
  expect(palavraComMenos).toBe(false);
})

test('Verificar se a pessoa é maior de idade', function(){

  expect(validacoes.verificarIdade(18)).toBe('maior de idade');
  expect(validacoes.verificarIdade(17)).toBe('menor de idade');
})

test('Verificar se retorna a soma correta', function(){

    expect(validacoes.somar(5, 3)).toBe(8);
})

test('Verificar se o nome começa com A', function(){

  expect(validacoes.nomeComecaComA('Aleksander')).toBe(true);
  expect(validacoes.nomeComecaComA('Bruno')).toBe(false);
})

test('Verificar se o campo esta azul', function(){

  expect(validacoes.campoVazio('')).toBe(true);
  expect(validacoes.campoVazio('vazio')).toBe(false);
})

test('Verificar se a senha é validada', function(){

  expect(validacoes.senhaValida('123456')).toBe(true);
  expect(validacoes.senhaValida('154')).toBe(false);
})

test('Verificar se o numero é positivo, negativo ou zero', function(){

  expect(validacoes.tipoNumero(0)).toBe('zero');
  expect(validacoes.tipoNumero(-6)).toBe('negativo');
  expect(validacoes.tipoNumero(5)).toBe('positivo');
})

test('Verificar se a multiplicação esta correta', function(){

  expect(validacoes.multiplicar(8, 9)).toBe(72);
})

test('Verificar se o email é valido', function(){

  expect(validacoes.emailValido('teste@gmail.com')).toBe(true);
  expect(validacoes.emailValido('teste.com')).toBe(false);
})

test('Verificar se pode votar', function(){

  expect(validacoes.podeVotar(16)).toBe(true);
  expect(validacoes.podeVotar(15)).toBe(false);
})

test('Verificar se a palavra esta em maiusculo', function(){

  expect(validacoes.estaMaiusculo('ALEK')).toBe(true);
  expect(validacoes.estaMaiusculo('teste')).toBe(false);
})

test('Verificar se passou de ano', function(){

  expect(validacoes.passou(7)).toBe(true);
  expect(validacoes.passou(4)).toBe(false);
})

test('Verificar se o numero esta entre 10 e 20', function(){

  expect(validacoes.entreDezEVinte(15)).toBe(true);
  expect(validacoes.entreDezEVinte(21)).toBe(false);
})

test('Verificar se o nome esta na lista', function(){

  expect(validacoes.nomeNaLista('João', 'Maria', 'Pedro')).toBe(true);
  expect(validacoes.nomeNaLista('Caio', 'Alek', 'Victor')).toBe(false);
})