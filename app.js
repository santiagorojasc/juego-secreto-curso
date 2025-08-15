let numeroSecreto = 0;
let intentos = 0;
let numerosSorteados = [];
let numeroMaximo = 10;

console.log(numeroSecreto)

function asignarTextoElemento(elemento, texto) {
    let elemntoHtml = document.querySelector(elemento);
    elemntoHtml.innerHTML = texto;
    return;
}

function generaNumeroSecreto() {
    let nummeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(nummeroGenerado);
    console.log(numerosSorteados);
    if (numerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles');
    } else {
        if (numerosSorteados.includes(nummeroGenerado)){
              return generaNumeroSecreto();
    
         }
        else {
            numerosSorteados.push(nummeroGenerado);
            return nummeroGenerado;
    }
}

    
}

function verificaIntento(){
    
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(numeroDeUsuario)
    if (numeroDeUsuario===numeroSecreto){
        asignarTextoElemento('p', `Acertaste el numero en ${intentos} ${(intentos===1)? 'vez':'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    else {
        if (numeroDeUsuario>numeroSecreto){
            asignarTextoElemento('p', 'El numero secreto es menor');
        }
        else {
            asignarTextoElemento('p', 'El numero secreto es mayor');
        }
        intentos ++;
        limpiaCaja();
    }
    return;
}

function condicionesIniciales(){
    asignarTextoElemento('p', `Indica un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generaNumeroSecreto();
    intentos=1;
}


function limpiaCaja(){
    document.querySelector('#valorUsuario').value='';
}

function reiniciarJuego(){
    // Limpar caja
    limpiaCaja();
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled','true');

}

condicionesIniciales();

asignarTextoElemento('h1', 'Juego de numero secreto');

