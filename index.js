let jugadores = ['Josckres', 'Chris', 'Abner', 'Error404', 'Jochis']
let contenedorChips = document.querySelector('#contenedor-chips')
let formAgregarJugador = document.querySelector('#agregar-Jugador')
let ruleta = document.querySelector('#wheel')
let botonGirar = document.querySelector('#spinButton')
let result = document.querySelector('#result')
let inicio = 0
let posicionActual = 0

const renderizarJugadores = () => {
    contenedorChips.innerHTML = ''
    ruleta.innerHTML = ''
    ruleta.style.setProperty('--count', Math.max(jugadores.length, 1))
    for (let i = 0; i < jugadores.length; i++) {
        let span = document.createElement('span')
        span.className = 'chip'
        span.textContent = jugadores[i]
        contenedorChips.appendChild(span)

        let spanRuleta = document.createElement('span')
        spanRuleta.textContent = jugadores[i]
        spanRuleta.className = 'wheel__label'
        spanRuleta.style.setProperty('--index', i + 1)
        ruleta.appendChild(spanRuleta)
    }
}

//Para agregar nombres al formulario y al arreglo jugadores
formAgregarJugador.addEventListener('submit', (event) => {
    event.preventDefault()
    jugadores.push(event.target.participantName.value)
    //Para limpiar el formulario
    formAgregarJugador.reset()
    renderizarJugadores()
})

const girarRuleta = () => {
    //Divido los grados (360) dentro de los paritcipantes.
    let espacioPorParticipante = 360 / jugadores.length
    //360/5 = 72

    //Luego 5 vueltas por defecto.
    let grados = (360) * 5
    //360 * 5 = 1800

    //Luego voy a generar un numero aleatorio entre el numero de participantes
    let numeroAleatorio = Math.floor(Math.random() * jugadores.length-1)
    // 8

    console.log(numeroAleatorio)
    let posicionDeGanador = (numeroAleatorio * espacioPorParticipante + (espacioPorParticipante/2));
    // (8 * 72 + (72/2))==612


    let extra = 90 - posicionDeGanador
    // 90 - 612 = -522

    posicionActual =  extra - posicionActual
    //-522 - -522

    inicio += grados + posicionActual;

    ruleta.style.setProperty('transition', 'transform 4s ease-out')
    ruleta.style.transform = `rotate(${inicio}deg)`;

    setTimeout(() => {
        result.textContent = jugadores[(numeroAleatorio)]
    }, 4100)

}

botonGirar.addEventListener('click', girarRuleta)

renderizarJugadores()