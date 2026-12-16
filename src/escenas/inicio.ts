import { obtenerHora } from '../utils/reloj'
import { icono } from '../utils/iconos'
import './inicio.css'
// Escena: pantalla de inicio (diseño 1, "Clásica")
// Devuelve el HTML de la escena para que main.ts lo meta dentro del teléfono.

export function pantallaInicio(): string {
  return /*html*/`
    <section class="pantalla-inicio" aria-label="Pantalla de inicio">

      <header class="barra-estado">
        <time class="barra-hora reloj">${obtenerHora()}</time>
        <span class="bateria" aria-label="Batería al 12%">${icono('bateria')}12%</span>
      </header>

      <time class="fecha-inicio" datetime="2026-03-13">viernes 13</time>

      <ul class="apps" aria-label="Aplicaciones">
        <li>
          <button class="app" type="button" data-app="mensajes" aria-label="Mensajes, 23 sin leer">
            <span class="app-icono" aria-hidden="true">${icono('mensaje')}<span class="app-globo">23</span></span>
            <span class="app-nombre">Mensajes</span>
          </button>
        </li>
        <li>
          <button class="app" type="button" data-app="notas" aria-label="Notas">
            <span class="app-icono" aria-hidden="true">${icono('notas')}</span>
            <span class="app-nombre">Notas</span>
          </button>
        </li>
        <li>
          <button class="app" type="button" data-app="galeria" aria-label="Galería, bloqueada">
            <span class="app-icono" aria-hidden="true">${icono('foto')}<span class="app-candado">${icono('candado')}</span></span>
            <span class="app-nombre">Galería</span>
          </button>
        </li>
        <li>
          <button class="app" type="button" data-app="calendario" aria-label="Calendario, bloqueado">
            <span class="app-icono" aria-hidden="true">${icono('calendario')}<span class="app-candado">${icono('candado')}</span></span>
            <span class="app-nombre">Calendario</span>
          </button>
        </li>
      </ul>

      <ul class="dock" aria-label="Dock">
        <li><button class="dock-app" type="button" aria-label="Teléfono">${icono('telefono')}</button></li>
        <li><button class="dock-app" type="button" aria-label="Cámara">${icono('camara')}</button></li>
        <li><button class="dock-app" type="button" aria-label="Ajustes">${icono('ajustes')}</button></li>
      </ul>

    </section>
  `
}
