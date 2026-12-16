import './style.css'
import { pantallaInicio } from './escenas/inicio';
import { pantallaBloqueo } from './escenas/bloqueo';
import { iniciarReloj } from './utils/reloj';
document.querySelector<HTMLDivElement>('#app')!.innerHTML = /*html*/`
  <h1>El teléfono perdido</h1>
  <main class="telefono">
    <div class="isla" aria-hidden="true"></div>
    <div class="pantalla">${pantallaBloqueo()}</div>
  </main>

`
iniciarReloj();

const bloqueo = document.querySelector('.pantalla-bloqueo') as HTMLElement;
let inicioX = 0;
let arrastrando = false;

bloqueo.addEventListener('pointermove', (e) => {
  if(arrastrando){
    let distancia = e.clientX - inicioX;
    distancia = Math.max(0, distancia)
    bloqueo.style.transform = `translateX(${distancia}px)`
    bloqueo.style.opacity = `${1 - distancia / 200}`
  }
})

bloqueo.addEventListener('pointerdown', (e) => {
  arrastrando = true;
  inicioX = e.clientX;
 
  bloqueo.setPointerCapture(e.pointerId);
  bloqueo.classList.remove('soltando')
});

bloqueo.addEventListener('pointerup', (e) => {
  bloqueo.classList.add('soltando')
  arrastrando= false
  const finX = e.clientX;
  const distancia = finX - inicioX; 
  const distanciaMinima = 80;

  if (distancia >= distanciaMinima) {
    bloqueo.style.transform = `translateX(100%)`
    bloqueo.style.opacity = `0`
    bloqueo.addEventListener('transitionend', () => {
        const pantalla = document.querySelector('.pantalla') 
        pantalla!.innerHTML = pantallaInicio();
    }, { once: true })
  } else {
    const desbloquear = document.querySelector('.desbloquear')
    desbloquear!.textContent = "Desliza más para desbloquear"
    bloqueo.style.transform = `translateX(0)`
    bloqueo.style.opacity = `1`
  }
});