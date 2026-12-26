"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { rememberSource } from "@/lib/inquiry-source";

/** 화면에 보이는 것 없음 — 어느 글을 보고 왔는지만 기억한다 */
export default function InquirySource() {
  const path = usePathname();
  useEffect(() => rememberSource(path), [path]);
  return null;
}
