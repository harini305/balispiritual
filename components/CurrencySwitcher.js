"use client";

import { createContext, useContext, useState } from "react";

const CurrencyContext = createContext(null);

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState("IDR");

  function changeCurrency(value) {
    setCurrency(value);
    window.localStorage.setItem("bsj-currency", value);
  }

  return <CurrencyContext.Provider value={{ currency, setCurrency: changeCurrency }}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  return useContext(CurrencyContext);
}

export default function CurrencySwitcher({ compact = false }) {
  const { currency, setCurrency } = useCurrency();
  return (
    <label className={`currency-switcher ${compact ? "is-compact" : ""}`}>
      <span className="sr-only">Display currency</span>
      <select value={currency} onChange={(event) => setCurrency(event.target.value)} aria-label="Display currency">
        <option value="IDR">IDR</option>
        <option value="USD">USD</option>
      </select>
    </label>
  );
}
