import './style.css'
import { iniciarReloj, pantallaBloqueo } from './escenas/bloqueo'
document.querySelector<HTMLDivElement>('#app')!.innerHTML = /*html*/`
  <h1>El teléfono perdido</h1>
  <main class="telefono">
    <div class="isla" aria-hidden="true"></div>
    ${pantallaBloqueo()}
  </main>

`
iniciarReloj();