/**
 * Helper para criar links do WhatsApp no formato wa.me
 * Segue o padrão E.164 (sem símbolos, apenas números com código do país)
 */

export function buildWhatsAppLink(phoneNumber: string, message: string): string {
  // Remove qualquer caractere que não seja número
  const cleanNumber = phoneNumber.replace(/\D/g, '')

  // Encode da mensagem para URL
  const encodedMessage = encodeURIComponent(message)

  // Retorna o link no formato oficial wa.me
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`
}

/**
 * Formata número de telefone para exibição amigável
 * Ex: 5521996805944 -> +55 21 99680-5944
 */
export function formatPhoneNumber(phoneNumber: string): string {
  const clean = phoneNumber.replace(/\D/g, '')

  if (clean.length === 13 && clean.startsWith('55')) {
    const countryCode = clean.slice(0, 2)
    const areaCode = clean.slice(2, 4)
    const firstPart = clean.slice(4, 9)
    const secondPart = clean.slice(9, 13)

    return `+${countryCode} ${areaCode} ${firstPart}-${secondPart}`
  }

  return phoneNumber
}
