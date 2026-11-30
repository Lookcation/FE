const yenAmount = new Intl.NumberFormat('ja-JP')

export function formatYen(amount: number) {
  return `¥${yenAmount.format(amount)}`
}
