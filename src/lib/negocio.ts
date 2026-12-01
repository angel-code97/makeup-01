import datos from '../data/negocio.json';

export const negocio = datos;

/** Un dato sin llenar se escribe entre corchetes, p. ej. "[PRECIO]". */
export function esPendiente(valor: string | undefined | null): boolean {
  return !valor || /^\s*\[.*\]\s*$/.test(valor);
}

/**
 * Enlace wa.me con el mensaje ya escrito. Mientras el número sea un marcador,
 * el enlace abre WhatsApp sin destinatario para que el botón siga funcionando.
 */
export function enlaceWhatsApp(mensaje: string): string {
  const numero = datos.whatsapp.numero.replace(/\D/g, '');
  const destino = esPendiente(datos.whatsapp.numero) || numero.length < 10 ? '' : numero;
  return `https://wa.me/${destino}?text=${encodeURIComponent(mensaje)}`;
}

export function enlaceMapa(busqueda: string): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(busqueda)}&z=15&output=embed`;
}

export function enlaceComoLlegar(busqueda: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(busqueda)}`;
}
