// Iconos de Tabler como SVG.
// "?raw" le pide a Vite el contenido del archivo como texto: el dibujo queda
// dentro de nuestro código, así que el navegador no tiene que descargar nada.
// Para añadir un icono: búscalo en tabler.io/icons, impórtalo aquí y súmalo a la lista.
import bateria from '@tabler/icons/outline/battery-2.svg?raw'
import mensaje from '@tabler/icons/outline/message.svg?raw'
import notas from '@tabler/icons/outline/checklist.svg?raw'
import foto from '@tabler/icons/outline/photo.svg?raw'
import calendario from '@tabler/icons/outline/calendar.svg?raw'
import candado from '@tabler/icons/outline/lock.svg?raw'
import telefono from '@tabler/icons/outline/phone.svg?raw'
import camara from '@tabler/icons/outline/camera.svg?raw'
import ajustes from '@tabler/icons/outline/settings.svg?raw'

const iconos = { bateria, mensaje, notas, foto, calendario, candado, telefono, camara, ajustes }

// Devuelve el SVG como texto, para meterlo en un template con ${icono('mensaje')}.
// Si escribes un nombre que no está en la lista, TypeScript te avisa.
export function icono(nombre: keyof typeof iconos): string {
  return iconos[nombre]
}
