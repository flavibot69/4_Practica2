// Seleccionamos la pantalla usando el ID que pusimos en el HTML
const pantalla = document.getElementById('pantalla');

function presionar(valor) {
    // Caso 1: Limpiar la pantalla (Botón C)
    if (valor === 'C') {
        pantalla.innerText = '0';
        return;
    }

    // Caso 2: Borrar el último carácter (Botón →)
    if (valor === 'borrar') {
        if (pantalla.innerText.length > 1) {
            pantalla.innerText = pantalla.innerText.slice(0, -1);
        } else {
            pantalla.innerText = '0';
        }
        return;
    }

    // Caso 3: Cambiar de positivo a negativo (Botón +/-)
    if (valor === '+/-') {
        if (pantalla.innerText !== '0') {
            if (pantalla.innerText.startsWith('-')) {
                pantalla.innerText = pantalla.innerText.slice(1);
            } else {
                pantalla.innerText = '-' + pantalla.innerText;
            }
        }
        return;
    }

    // Caso 4: Calcular el resultado (Botón =)
    if (valor === '=') {
        try {
            // Reemplazamos los símbolos visuales por operadores que JS entienda
            // '×' pasa a '*' y '÷' pasa a '/'
            let formula = pantalla.innerText.replace(/×/g, '*').replace(/÷/g, '/');
            
            // eval() calcula el string matemático
            let resultado = eval(formula);

            // Si el resultado es decimal, lo limitamos a 8 dígitos para que no se salga de la pantalla
            if (resultado.toString().includes('.')) {
                resultado = parseFloat(resultado.toFixed(8));
            }

            pantalla.innerText = resultado;
        } catch (error) {
            pantalla.innerText = 'Error';
            setTimeout(() => { pantalla.innerText = '0'; }, 1500);
        }
        return;
    }

    // Caso 5: Escribir números y operadores en pantalla
    if (pantalla.innerText === '0' && valor !== '.') {
        // Si hay un 0 y escribimos un número, reemplazamos el 0
        pantalla.innerText = valor;
    } else {
        // De lo contrario, lo concatenamos (lo pegamos al final)
        pantalla.innerText += valor;
    }
}