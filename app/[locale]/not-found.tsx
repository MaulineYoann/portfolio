import Link from "next/link";
export default function NotFound() {
  return (
    <section className="px-5 py-40 text-center">
      <h1 className="text-5xl font-semibold">Page introuvable</h1>
      <p className="mt-5 text-[var(--muted)]">
        Cette page n’existe pas, ou plus.
      </p>
      <Link
        className="mt-8 inline-block rounded-full bg-[var(--blue)] px-7 py-3 text-white"
        href="/fr"
      >
        Retour à l’accueil
      </Link>
    </section>
  );
}
