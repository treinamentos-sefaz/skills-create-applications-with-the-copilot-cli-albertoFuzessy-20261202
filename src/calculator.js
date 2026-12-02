#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   - add       (adição, +)
 *   - subtract  (subtração, -)
 *   - multiply  (multiplicação, ×)
 *   - divide    (divisão, ÷)
 *
 * Uso:
 *   node src/calculator.js <operação> <a> <b>
 *
 * Exemplos:
 *   node src/calculator.js add 2 3        # 5
 *   node src/calculator.js subtract 5 2   # 3
 *   node src/calculator.js multiply 4 3   # 12
 *   node src/calculator.js divide 10 2    # 5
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

const operations = {
  add: addition,
  subtract: subtraction,
  multiply: multiplication,
  divide: division,
};

function main(argv) {
  const [op, rawA, rawB] = argv;

  if (argv.length !== 3) {
    console.error('Uso: node src/calculator.js <add|subtract|multiply|divide> <a> <b>');
    return 1;
  }

  const fn = operations[op];
  if (!fn) {
    console.error(`Operação inválida: "${op}". Use add, subtract, multiply ou divide.`);
    return 1;
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (rawA.trim() === '' || rawB.trim() === '' || Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Entrada inválida: <a> e <b> devem ser números.');
    return 1;
  }

  try {
    console.log(fn(a, b));
    return 0;
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { addition, subtraction, multiplication, division };
