"use client";

import type { ReactNode } from "react";
import { SaparProvider } from "@/components/sapar/sapar-provider";

interface SaparShellProps {
  children: ReactNode;
}

export function SaparShell({ children }: SaparShellProps) {
  return <SaparProvider>{children}</SaparProvider>;
}
