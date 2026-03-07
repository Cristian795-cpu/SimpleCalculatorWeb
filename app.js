const btn = document.querySelectorAll('.btn');
const inputNumero = document.querySelector('.text');
const respuesta = document.querySelector('.respuesta');

let arrayNum = [];
let arrayOp = [];

btn.forEach(nodo => {
    nodo.addEventListener('click', (e) => {
        e.preventDefault();
        const tecla = nodo.textContent.trim();
        
        // Manejar botones especiales
        if (tecla === 'C') {
            // Limpiar todo
            inputNumero.value = '';
            respuesta.textContent = 'Respuesta';
            arrayNum = [];
            arrayOp = [];
            return;
        }
        
        if (tecla === 'D') {
            // Borrar último carácter
            inputNumero.value = inputNumero.value.slice(0, -1);
            return;
        }
        
        if (tecla === 'X') {
            // Cambiar X por * para multiplicación
            inputNumero.value += '*';
            return;
        }
        
        if (tecla === '%') {
            // Calcular porcentaje del último número
            const valor = inputNumero.value;
            const numeros = valor.match(/(\d+\.?\d*)$/);
            if (numeros) {
                const numero = parseFloat(numeros[0]);
                const porcentaje = numero / 100;
                inputNumero.value = valor.slice(0, -numeros[0].length) + porcentaje;
            }
            return;
        }
        
        // Evitar operadores duplicados
        const ultimoChar = inputNumero.value.slice(-1);
        const operadores = ['+', '-', '*', '/', '%'];
        
        if (operadores.includes(tecla) && operadores.includes(ultimoChar)) {
            // Reemplazar el último operador
            inputNumero.value = inputNumero.value.slice(0, -1) + tecla;
        } else {
            // Agregar número u operador normal
            inputNumero.value += tecla;
        }
    });
});

document.getElementById('resultado').addEventListener('click', (e) => {
    e.preventDefault();
    const val = inputNumero.value;
    
    if (!val) {
        respuesta.textContent = 'Error';
        return;
    }
    
    try {
        // Limpiar arrays
        arrayNum = [];
        arrayOp = [];
        
        let numeroActual = '';
        
        // Recorrer la expresión
        for (let i = 0; i < val.length; i++) {
            const char = val[i];
            
            if (char === '+' || char === '-' || char === '*' || char === '/') {
                // Si encontramos un operador
                if (numeroActual) {
                    arrayNum.push(parseFloat(numeroActual));
                    numeroActual = '';
                }
                arrayOp.push(char);
            } else {
                // Si es un número o punto decimal
                numeroActual += char;
            }
        }
        
        // Agregar el último número
        if (numeroActual) {
            arrayNum.push(parseFloat(numeroActual));
        }
        
        // Realizar el cálculo si hay números
        if (arrayNum.length > 0) {
            // Copia de los arrays para no modificar los originales
            let numeros = [...arrayNum];
            let operadores = [...arrayOp];
            
            // Primero multiplicaciones y divisiones
            for (let i = 0; i < operadores.length; i++) {
                if (operadores[i] === '*' || operadores[i] === '/') {
                    const num1 = numeros[i];
                    const num2 = numeros[i + 1];
                    
                    if (operadores[i] === '*') {
                        numeros[i] = num1 * num2;
                    } else {
                        if (num2 === 0) {
                            throw new Error('División por cero');
                        }
                        numeros[i] = num1 / num2;
                    }
                    
                    numeros.splice(i + 1, 1);
                    operadores.splice(i, 1);
                    i--;
                }
            }
            
            // Luego sumas y restas
            let resultado = numeros[0];
            for (let i = 0; i < operadores.length; i++) {
                if (operadores[i] === '+') {
                    resultado += numeros[i + 1];
                } else if (operadores[i] === '-') {
                    resultado -= numeros[i + 1];
                }
            }
            
            // Mostrar resultado
            inputNumero.value = resultado;
            respuesta.textContent = '= ' + resultado;
        }
    } catch (error) {
        respuesta.textContent = 'Error';
        console.error('Error en cálculo:', error);
    }
});

// Manejar teclado
document.addEventListener('keydown', (e) => {
    const teclasPermitidas = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '+', '-', '*', '/', 'Enter', 'Backspace', 'Escape'];
    
    if (teclasPermitidas.includes(e.key)) {
        e.preventDefault();
        
        if (e.key === 'Enter') {
            document.getElementById('resultado').click();
        } else if (e.key === 'Backspace') {
            inputNumero.value = inputNumero.value.slice(0, -1);
        } else if (e.key === 'Escape') {
            inputNumero.value = '';
            respuesta.textContent = 'Respuesta';
        } else {
            inputNumero.value += e.key;
        }
    }
});