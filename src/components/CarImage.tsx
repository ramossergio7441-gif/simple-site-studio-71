import { useState } from "react";
import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  src: string | undefined;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function CarImage({ src, alt, className, priority = false }: Props) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div className={cn("flex flex-col items-center justify-center gap-2 bg-secondary text-muted-foreground", className)} role="img" aria-label={`${alt} — fotografia indisponível`}>
        <Camera className="h-8 w-8 opacity-60" />
        <span className="text-xs uppercase tracking-widest">Fotografia em breve</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={cn("object-cover", className)}
    />
  );
}
