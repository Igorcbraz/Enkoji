function tlv(id: string, value: string): string {
  const len = String(value.length).padStart(2, '0')
  return `${id}${len}${value}`
}

function crc16Ccitt(payload: string): string {
  let crc = 0xffff
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8
    for (let bit = 0; bit < 8; bit++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff
      } else {
        crc = (crc << 1) & 0xffff
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0')
}

export function buildStaticPixPayload({
  key,
  merchantName = 'TEMPLO ENKOJI',
  merchantCity = 'ITAPECERICA',
}: {
  key: string
  merchantName?: string
  merchantCity?: string
}): string {
  const merchantAccount = tlv('26', tlv('00', 'br.gov.bcb.pix') + tlv('01', key.trim()))
  const additionalData = tlv('62', tlv('05', '***'))

  const withoutCrc =
    tlv('00', '01') +
    merchantAccount +
    tlv('52', '0000') +
    tlv('53', '986') +
    tlv('58', 'BR') +
    tlv('59', merchantName.slice(0, 25)) +
    tlv('60', merchantCity.slice(0, 15)) +
    additionalData +
    '6304'

  return withoutCrc + crc16Ccitt(withoutCrc)
}
