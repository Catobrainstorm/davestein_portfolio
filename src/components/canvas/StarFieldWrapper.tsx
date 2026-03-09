"use client";

import dynamic from "next/dynamic";

const StarField = dynamic(() => import("@/components/canvas/StarField"), { ssr: false });

export default function StarFieldWrapper() {
  return <StarField />;
}