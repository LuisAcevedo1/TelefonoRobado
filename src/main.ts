import './style.css'
import { iniciarReloj, pantallaBloqueo } from './escenas/bloqueo'
import { pantallaInicio } from './escenas/inicio';
document.querySelector<HTMLDivElement>('#app')!.innerHTML = /*html*/`
  <h1>El teléfono perdido</h1>
  <main class="telefono">
    <div class="isla" aria-hidden="true"></div>
    <div class="pantalla">${pantallaBloqueo()}</div>
  </main>

`
iniciarReloj();

const boton = document.querySelector('.desbloquear')     // 1. busca el botón de desbloquear

boton!.addEventListener('click', () => {         // 2. "cuando lo toquen, haz esto:"
  const pantalla = document.querySelector('.pantalla') // 3. busca el hueco
  pantalla!.innerHTML = pantallaInicio();                   // 4. pon la escena de inicio
})