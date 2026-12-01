"use client";

import { formatPrice } from "@/lib/currency";
import { useCurrency } from "./CurrencySwitcher";

export default function Price({ pair, prefix = "", className = "" }) {
  const { currency } = useCurrency();
  return <span className={`price ${className}`} data-currency={currency}>{prefix}{formatPrice(pair, currency)}</span>;
}
