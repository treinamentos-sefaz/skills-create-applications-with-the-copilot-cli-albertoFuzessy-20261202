#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   - add       (adição, +)
 *   - subtract  (subtração, -)
 *   - multiply  (multiplicação, ×)
 *   - divide    (divisão, ÷)
 *   - modulo    (resto da divisão, %)
 *   - power     (potência, ^)
 *   - sqrt      (raiz quadrada, √; recebe apenas um operando)
 *
 * Uso:
 *   node src/calculator.js <operação> <a> <b>
 *   node src/calculator.js sqrt <n>
 *
 * Exemplos:
 *   node src/calculator.js add 2 3        # 5
 *   node src/calculator.js subtract 5 2   # 3
 *   node src/calculator.js multiply 4 3   # 12
 *   node src/calculator.js divide 10 2    # 5
 *   node src/calculator.js modulo 10 3    # 1
 *   node src/calculator.js power 2 8      # 256
 *   node src/calculator.js sqrt 9         # 3
 */

/** Adição: a + b */
function addition(a, b) {
  return a + b;
}

/** Subtração: a - b */
function subtraction(a, b) {
  return a - b;
}

/** Multiplicação: a × b */
function multiplication(a, b) {
  return a * b;
}

/** Divisão: a ÷ b (lança erro se b for zero) */
function division(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

/** Módulo: resto da divisão de a por b (lança erro se b for zero) */
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

/** Potência: base elevada a exponent */
function power(base, exponent) {
  return base ** exponent;
}

/** Raiz quadrada de n (lança erro se n for negativo) */
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Não é possível calcular a raiz quadrada de número negativo.');
  }
  return Math.sqrt(n);
}

const operations = {
  add: addition,
  subtract: subtraction,
  multiply: multiplication,
  divide: division,
  modulo,
  power,
  sqrt: squareRoot,
};

const unaryOperations = new Set(['sqrt']);

function main(argv) {
  const [op, ...rawArgs] = argv;
  const names = Object.keys(operations).join('|');

  const fn = operations[op];
  if (!fn) {
    console.error(`Uso: node src/calculator.js <${names}> <a> [b]`);
    return 1;
  }

  const arity = unaryOperations.has(op) ? 1 : 2;
  if (rawArgs.length !== arity) {
    console.error(`Operação "${op}" requer ${arity} operando(s).`);
    return 1;
  }

  const nums = rawArgs.map((raw) => (raw.trim() === '' ? NaN : Number(raw)));
  if (nums.some(Number.isNaN)) {
    console.error('Entrada inválida: os operandos devem ser números.');
    return 1;
  }

  try {
    console.log(fn(...nums));
    return 0;
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = {
  addition,
  subtraction,
  multiplication,
  division,
  modulo,
  power,
  squareRoot,
};
