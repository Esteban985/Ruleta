let jugadores = ['Josckres', 'Chris', 'Abner', 'Error404', 'Jochis']
let contenedorChips = document.querySelector('#contenedor-chips')
let formAgregarJugador = document.querySelector('#agregar-Jugador')
let ruleta = document.querySelector('#wheel')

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

renderizarJugadores()