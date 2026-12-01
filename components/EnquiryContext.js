"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { goToSection } from "@/lib/navigation";

const EnquiryContext = createContext(null);

export function EnquiryProvider({ children }) {
  const [offering, setOffering] = useState("");
  const value = useMemo(() => ({
    offering,
    startEnquiry(title) {
      setOffering(title);
      goToSection("contact");
    },
  }), [offering]);
  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  return useContext(EnquiryContext);
}
