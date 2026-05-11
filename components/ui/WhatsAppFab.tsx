"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";

const WHATSAPP =
  "https://wa.me/919682697497?text=Hi%20Musaib%2C%20I%27m%20interested%20in%20a%20website%20project.%20Can%20we%20talk%3F";

export function WhatsAppFab() {
  return (
    <Link
      href={WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-60 inline-flex h-14 w-14 items-center justify-center rounded-full bg-(--color-gold) text-black shadow-[0_20px_80px_rgba(244,161,27,0.35)] ring-1 ring-[rgba(244,161,27,0.35)] transition hover:translate-y-[-2px] hover:shadow-[0_26px_90px_rgba(244,161,27,0.45)] md:hidden"
      aria-label="Hire Musaib on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" aria-hidden />
    </Link>
  );
}

