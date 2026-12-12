// Número del cliente: prefijo de país + número, sin "+" ni espacios
export const NUMERO_WHATSAPP = '34602808388';

export function crearEnlaceWhatsapp(mensaje: string): string {
    return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}