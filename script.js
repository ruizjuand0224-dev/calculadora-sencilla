// Elementos del DOM
const historialEl = document.getElementById('historial');
const resultadoEl = document.getElementById('resultado');
const botones = document.querySelectorAll('.btn');

// Estado de la calculadora
let operacion = '';
let resultadoCalculado = false;

// Actualiza la pantalla
function actualizarPantalla() {
  resultadoEl.textContent = operacion || '0';
}

// Agrega un número u operador
function agregarValor(valor) {
  if (resultadoCalculado) {
    // Si ya se calculó, empezar una operación nueva
    // Si es un operador, seguir con el resultado anterior
    if (['+', '-', '*', '/'].includes(valor)) {
      operacion = resultadoEl.textContent;
    } else {
      operacion = '';
    }
    resultadoCalculado = false;
  }

  // Evitar dos operadores seguidos
  const ultimo = operacion.slice(-1);
  if (['+', '-', '*', '/'].includes(valor) && ['+', '-', '*', '/'].includes(ultimo)) {
    operacion = operacion.slice(0, -1) + valor;
  } else {
    operacion += valor;
  }

  actualizarPantalla();
}

// Limpia todo
function limpiar() {
  operacion = '';
  historialEl.textContent = '';
  resultadoCalculado = false;
  actualizarPantalla();
}

// Borra el último carácter
function borrar() {
  operacion = operacion.slice(0, -1);
  actualizarPantalla();
}

// Calcula el resultado
function calcular() {
  if (!operacion) return;

  try {
    // Mostrar la operación en el historial
    historialEl.textContent = operacion + ' =';

    // Evaluar de forma segura: solo números y operadores básicos
    const soloPermitidos = /^[0-9+\-*/.% ]+$/;
    if (!soloPermitidos.test(operacion)) {
      throw new Error('Operación no válida');
    }

    const resultado = Function(`return ${operacion}`)();

    // Validar división por cero
    if (!isFinite(resultado)) {
      throw new Error('No se puede dividir entre 0');
    }

    resultadoEl.textContent = resultado;
    operacion = String(resultado);
    resultadoCalculado = true;

  } catch (error) {
    resultadoEl.textContent = 'Error';
    operacion = '';
  }
}

// Eventos de los botones
botones.forEach(boton => {
  boton.addEventListener('click', () => {
    const valor = boton.dataset.valor;
    const accion = boton.dataset.accion;

    if (accion === 'limpiar') limpiar();
    else if (accion === 'borrar') borrar();
    else if (accion === 'igual') calcular();
    else if (accion === 'porcentaje') {
      operacion = operacion ? `(${operacion})/100` : '';
      calcular();
    }
    else if (valor) agregarValor(valor);
  });
});

// Soporte para teclado
document.addEventListener('keydown', (e) => {
  if (/[0-9+\-*/.%]/.test(e.key)) agregarValor(e.key);
  if (e.key === 'Enter' || e.key === '=') calcular();
  if (e.key === 'Backspace') borrar();
  if (e.key === 'Escape') limpiar();
});
