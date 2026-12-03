"use client";

import { useEffect } from "react";
import { initSite } from "@/lib/motion";

export default function Motion() {
  useEffect(() => initSite(), []);
  return null;
}
