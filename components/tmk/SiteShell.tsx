"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Header } from "./header";
import { Footer } from "./footer";
import { LenisProvider } from "@/components/animations/LenisProvider";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { WhatsAppFab } from "@/components/ui/WhatsAppFab";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <LenisProvider>
      <div className="min-h-dvh bg-(--color-bg) text-(--color-text)">
        <ScrollProgress />
        <Header />
        <WhatsAppFab />

        <AnimatePresence mode="wait">
          <motion.main
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="tmk-page"
          >
            {children}
          </motion.main>
        </AnimatePresence>

        <Footer />
      </div>
    </LenisProvider>
  );
}

