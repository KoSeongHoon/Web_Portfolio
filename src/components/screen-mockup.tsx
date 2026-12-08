import Image from "next/image";
import type { Shot } from "@/lib/content";

const assetBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function ScreenMockup({ shot, kind }: { shot: Shot; kind: "phone" | "browser" }) {
  if (kind === "browser") {
    return (
      <figure className="mockup flex flex-col">
        <div className="overflow-hidden rounded-xl border border-stone-300 bg-stone-100 shadow-sm">
          <div className="flex items-center gap-2 border-b border-stone-200 bg-white px-3 py-2">
            <span className="size-2 rounded-full bg-rose-200" />
            <span className="size-2 rounded-full bg-amber-200" />
            <span className="size-2 rounded-full bg-emerald-200" />
            <span className="ml-2 h-4 flex-1 rounded-full bg-stone-100" />
          </div>
          <div className="bg-white">
            <Image
              src={`${assetBase}${shot.src}`}
              alt={shot.alt}
              width={shot.width ?? 1280}
              height={shot.height ?? 800}
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </div>
        </div>
        <figcaption className="mt-2 text-center text-sm font-medium text-stone-700">{shot.caption}</figcaption>
      </figure>
    );
  }

  return (
    <figure className="mockup flex flex-col items-center">
      <div className="phone-shell w-full max-w-[220px] rounded-[1.7rem] border border-stone-300 bg-stone-800 p-1.5 shadow-md">
        <div className="overflow-hidden rounded-[1.3rem] bg-white">
          <div className="flex justify-center bg-stone-50 py-1.5">
            <span className="h-1.5 w-10 rounded-full bg-stone-300" />
          </div>
          <Image
            src={`${assetBase}${shot.src}`}
            alt={shot.alt}
            width={shot.width ?? 390}
            height={shot.height ?? 844}
            className="aspect-[9/16] w-full object-cover object-top"
          />
        </div>
      </div>
      <figcaption className="mt-2 text-center text-sm font-medium text-stone-700">{shot.caption}</figcaption>
    </figure>
  );
}
