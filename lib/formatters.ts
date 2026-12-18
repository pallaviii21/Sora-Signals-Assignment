export function formatUsd(value: number, options?: { signed?: boolean; decimals?: number }): string {
  const decimals = options?.decimals ?? 2;
  const abs = Math.abs(value);
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(abs);

  if (value < 0) {
    return `-${formatted}`;
  }
  if (options?.signed && value > 0) {
    return `+${formatted}`;
  }
  return formatted;
}

export function formatCompactUsd(value: number): string {
  if (!Number.isFinite(value)) return "$0";
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(2)}M`;
  }
  if (value >= 1_000) {
    return `$${(value / 1_000).toFixed(1)}k`;
  }
  return formatUsd(value, { decimals: 0 });
}

export function formatPercent(value: number, options?: { signed?: boolean; decimals?: number }): string {
  const decimals = options?.decimals ?? 2;
  const absFormatted = Math.abs(value).toFixed(decimals);
  if (value < 0) {
    return `-${absFormatted}%`;
  }
  if (options?.signed && value > 0) {
    return `+${absFormatted}%`;
  }
  return `${absFormatted}%`;
}

export function formatPrice(value: number): string {
  if (!Number.isFinite(value)) return "$0.00";
  if (value >= 1000) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  }
  if (value >= 10) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 3,
    }).format(value);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  }).format(value);
}

export function formatQuantity(value: number, symbol: string): string {
  if (!Number.isFinite(value) || value === 0) return `0 ${symbol}`;
  if (value < 1) {
    return `${value.toFixed(5)} ${symbol}`;
  }
  if (value < 100) {
    return `${value.toFixed(3)} ${symbol}`;
  }
  return `${value.toFixed(2)} ${symbol}`;
}
