// Funciones Recursivas

function factorial(n) {
  if(n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

function mostrarFactorial(){
  const nums = [0, 3, 5];
  let resultados = nums.map(n => `Factorial de ${n}: ${factorial(n)}`).join('<br>');
  document.getElementById('salidaFactorial').innerHTML = resultados;
}

function sumaRecursiva(arr) {
  if(arr.length === 0) return 0;
  return arr[0] + sumaRecursiva(arr.slice(1));
}

function mostrarSumaRecursiva(){
  const arr = [1,2,3,4,5];
  const suma = sumaRecursiva(arr);
  document.getElementById('salidaSumaRec').innerText = `Suma de [${arr.join(', ')}]: ${suma}`;
}

// Funciones Predefinidas

function mostrarMaxMin(){
  const numeros = [10, 4, 99, 27];
  const max = Math.max(...numeros);
  const min = Math.min(...numeros);
  document.getElementById('salidaMaxMin').innerText = `Máximo: ${max}, Mínimo: ${min}`;
}

function mostrarManipulacionCadena(){
  const nombre = "juan perez";
  const mayus = nombre.toUpperCase();
  // Obtener iniciales: J.P.
  const iniciales = nombre.split(' ').map(p => p.charAt(0).toUpperCase()).join('.');
  document.getElementById('salidaCadena').innerText = `Mayúsculas: ${mayus}, Iniciales: ${iniciales}.`;
}

// Funciones Básicas con Arreglos

function modificarColores(){
  let colores = ['rojo', 'verde'];
  colores.push('azul'); // agregar al final
  colores.unshift('amarillo'); // agregar al inicio
  colores.pop(); // eliminar último
  colores.shift(); // eliminar primero
  document.getElementById('salidaColores').innerText = `Colores actuales: ${colores.join(', ')}`;
}

function ordenarYBuscar(){
  let numeros = [15, 3, 8, 22, 7];
  numeros.sort((a,b) => a-b); // ordenar ascendente
  let existe = numeros.includes(8);
  document.getElementById('salidaOrdenar').innerText = `Ordenados: ${numeros.join(', ')} | ¿Contiene 8?: ${existe}`;
}
