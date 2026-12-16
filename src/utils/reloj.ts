export function obtenerHora(): string{
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const formatted = `${hours}:${minutes}`;
    return formatted;
}


export function iniciarReloj(): void { 
  setInterval(() => {
    const horas = document.querySelectorAll('.reloj')
    horas.forEach((hora) => hora.textContent = `${obtenerHora()}`)
  }, 1000)
}