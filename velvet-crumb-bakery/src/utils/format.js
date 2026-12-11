export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateOrderId() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `VC-${num}`;
}
