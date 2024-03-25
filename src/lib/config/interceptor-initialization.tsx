"use client";

import { useEffect } from "react";

import setup from "@/lib/config/axios-interceptors.ts";
export default function InterceptorInitialization() {
  useEffect(() => setup(), []);
  return null;
}
