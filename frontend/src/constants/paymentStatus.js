export const PAYMENT_STATUS = {
  PAID: { code: 'paid', label: '✅ 결제완료' },
  REFUND_REQUESTED: { code: 'refund_requested', label: '📥 환불요청' },
  REFUNDED: { code: 'refunded', label: '💸 환불완료' }, // ✅ 이거 추가
  FAILED: { code: 'failed', label: '❌ 결제실패' },
};