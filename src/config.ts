/* Número de WhatsApp da Zuco, só dígitos, com 55 e DDD. Ex.: "5573999990000".
   Hoje é o número do Gabriel. Para trocar, mude aqui ou defina NEXT_PUBLIC_WHATSAPP_ZUCO na Vercel. */
export const WHATSAPP_ZUCO = process.env.NEXT_PUBLIC_WHATSAPP_ZUCO || "5585999688153";

export function linkWhatsApp(texto: string) {
  const numero = WHATSAPP_ZUCO.replace(/\D/g, "");
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}
