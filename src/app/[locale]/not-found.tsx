import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 text-3xl font-semibold">Page introuvable · Page not found</h1>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/fr" className="btn btn-primary">Accueil</Link>
        <Link href="/en" className="btn btn-ghost">Home</Link>
      </div>
    </div>
  );
}
