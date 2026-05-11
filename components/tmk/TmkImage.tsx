"use client";

import Image, { type ImageProps } from "next/image";

export function TmkImage(props: ImageProps) {
  return <Image {...props} unoptimized />;
}

