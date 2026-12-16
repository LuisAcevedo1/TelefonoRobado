import { obtenerHora } from '../utils/reloj'
import './inicio.css'
// Escena: pantalla de inicio (diseño 1, "Clásica")
// Devuelve el HTML de la escena para que main.ts lo meta dentro del teléfono.

export function pantallaInicio(): string {
  return /*html*/`
    <section class="pantalla-inicio" aria-label="Pantalla de inicio">

      <header class="barra-estado">
        <time class="barra-hora reloj">${obtenerHora()}</time>
        <span class="bateria" aria-label="Batería al 12%"><i class="ti ti-battery-2"></i>12%</span>
      </header>

      <time class="fecha-inicio" datetime="2026-03-13">viernes 13</time>

      <ul class="apps" aria-label="Aplicaciones">
        <li>
          <button class="app" type="button" data-app="mensajes" aria-label="Mensajes, 23 sin leer">
            <span class="app-icono" aria-hidden="true"><i class="ti ti-message"></i><span class="app-globo">23</span></span>
            <span class="app-nombre">Mensajes</span>
          </button>
        </li>
        <li>
          <button class="app" type="button" data-app="notas" aria-label="Notas">
            <span class="app-icono" aria-hidden="true"><i class="ti ti-checklist"></i></span>
            <span class="app-nombre">Notas</span>
          </button>
        </li>
        <li>
          <button class="app" type="button" data-app="galeria" aria-label="Galería, bloqueada">
            <span class="app-icono" aria-hidden="true"><i class="ti ti-photo"></i><span class="app-candado"><i class="ti ti-lock"></i></span></span>
            <span class="app-nombre">Galería</span>
          </button>
        </li>
        <li>
          <button class="app" type="button" data-app="calendario" aria-label="Calendario, bloqueado">
            <span class="app-icono" aria-hidden="true"><i class="ti ti-calendar"></i><span class="app-candado"><i class="ti ti-lock"></i></span></span>
            <span class="app-nombre">Calendario</span>
          </button>
        </li>
      </ul>

      <ul class="dock" aria-label="Dock">
        <li><button class="dock-app" type="button" aria-label="Teléfono"><i class="ti ti-phone"></i></button></li>
        <li><button class="dock-app" type="button" aria-label="Cámara"><i class="ti ti-camera"></i></button></li>
        <li><button class="dock-app" type="button" aria-label="Ajustes"><i class="ti ti-settings"></i></button></li>
      </ul>

    </section>
  `
}
