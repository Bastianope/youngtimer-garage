import Image from "next/image";
import type { DossierImage } from "@/lib/dossiers/types";

// Photo de dossier avec légende et crédit. priority pour la photo d'en-tête (LCP).
export function DossierFigure({ image, priority = false }: { image: DossierImage; priority?: boolean }) {
  const hasCaption = image.caption || image.credit;
  return (
    <figure className="mt-6">
      <div className="relative aspect-[16/9] overflow-hidden rounded-md bg-black/5">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 736px"
          className="object-cover"
          style={image.position ? { objectPosition: image.position } : undefined}
        />
      </div>
      {hasCaption && (
        <figcaption className="mt-1.5 text-xs text-black/50">
          {image.caption}
          {image.caption && image.credit && " · "}
          {image.credit &&
            (image.credit.url ? (
              <a href={image.credit.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                {image.credit.label}
              </a>
            ) : (
              image.credit.label
            ))}
        </figcaption>
      )}
    </figure>
  );
}
