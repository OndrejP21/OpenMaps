"use client";

import dynamic from "next/dynamic";

// Toto zde musí být, abychom vypnuli Server Side Render
const OpenStreetMap = dynamic(() => import("../app/components/SimpleMap"), {
  ssr: false,
});

export default function SimpleMap() {
  return <OpenStreetMap />;
}
