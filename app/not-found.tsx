import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <p className="font-display text-[24vw] font-black leading-none tracking-tightest md:text-[16rem]">
        404
      </p>
      <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.24em] text-rust">
        Cette pièce n’est pas là
      </p>
      <Link
        href="/shop"
        className="mt-8 bg-ink px-7 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-bone transition-colors hover:bg-rust"
      >
        Retour à la collection
      </Link>
    </div>
  );
}
