import './style.css'
import { pantallaBloqueo } from './escenas/bloqueo'
document.querySelector<HTMLDivElement>('#app')!.innerHTML = /*html*/`
  <h1>El teléfono perdido</h1>
  <main class="telefono">${pantallaBloqueo()}</main>

`
