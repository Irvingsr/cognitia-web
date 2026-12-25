import { whatsappCon } from '../data/contacto'
import { medir } from './medicion'

/**
 * Abre WhatsApp con un mensaje que lleva datos de la persona (su nombre, su negocio, lo que
 * escribió). Es una función y no un enlace para que esos datos no queden en la página, donde
 * la medición podría leerlos. Solo se mide el clic.
 */
export function abrirWhatsapp(mensaje, boton) {
  medir('clic_whatsapp', { pagina: window.location.pathname, boton })
  const url = whatsappCon(mensaje)
  const ventana = window.open(url, '_blank')
  if (ventana) ventana.opener = null
  else window.location.href = url // el navegador no dejó abrir otra pestaña
}
