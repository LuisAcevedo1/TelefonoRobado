import { obtenerHora } from '../utils/reloj'
import './bloqueo.css'
// Escena: pantalla de bloqueo (diseño 3, "Maniático")
// Devuelve el HTML de la escena para que main.ts lo meta dentro del teléfono.

export function pantallaBloqueo(): string {
  return /*html*/`
    <section class="pantalla-bloqueo" aria-label="Pantalla de bloqueo">

      <time class="hora">${obtenerHora()}</time>
      <time class="fecha" datetime="2026-03-13">viernes, 13 de marzo</time>

      <p class="mensaje-fijado">Si encuentras este celular, estoy muerto.</p>

      <section class="tareas" aria-labelledby="titulo-tareas">
        <h2 id="titulo-tareas">Tareas de hoy</h2>
        <ul>
          <li><s>Alimentar sujetos 1-7</s></li>
          <li><s>Comprar cal viva</s></li>
          <li>Respirar</li>
        </ul>
      </section>

      <button class="desbloquear" type="button">Toca para desbloquear</button>

    </section>
  `
}

export function iniciarReloj(): void { 
  setInterval(() => {
    const hora = document.querySelector('.hora')
    if (hora) { hora.textContent = obtenerHora() }
  }, 1000)
}