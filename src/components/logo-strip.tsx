import Image from "next/image";
import { tools } from "@/data/profile";

/** The slanted moving strip. The list is drawn twice so the loop has no gap. */
export function LogoStrip() {
  return (
    <section className="logo-strip" aria-label="Tools I use">
      <div>
        {[false, true].map((copy) =>
          tools.map(([file, name]) => (
            <span key={`${file}-${copy}`} aria-hidden={copy || undefined}>
              <Image src={`/logos/${file}.svg`} alt="" width={34} height={34} loading="eager" />
              {name}
            </span>
          )),
        )}
      </div>
    </section>
  );
}
