"use client";

import { Button } from "@/components/ui/button";
import { useApp } from "@/hooks/use-app";
import { cn } from "@/lib/utils";

export function LanguageToggle() {
  const { locale, setLocale } = useApp();

  return (
    <div className="flex items-center gap-1 rounded-full border bg-secondary p-1">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setLocale('en')}
        className={cn(
          "rounded-full px-3 py-1 text-sm",
          locale === 'en' && "bg-background shadow-sm"
        )}
      >
        EN
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setLocale('sv')}
        className={cn(
          "rounded-full px-3 py-1 text-sm",
          locale === 'sv' && "bg-background shadow-sm"
        )}
      >
        SV
      </Button>
    </div>
  );
}
