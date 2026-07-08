"use client";

import { ReactNode } from "react";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { ToastProvider } from "./toast-provider";
import { FloatingButtons } from "./floating-buttons";

export function AppWrapper({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <Navbar />
      <div>{children}</div>
      <Footer />
      <FloatingButtons />
    </ToastProvider>
  );
}
