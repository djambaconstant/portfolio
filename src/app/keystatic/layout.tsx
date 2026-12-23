import KeystaticApp from "./keystatic";

export const metadata = { title: "Admin | Portfolio", robots: { index: false, follow: false } };

export default function Layout() {
  return (
    <html lang="fr">
      <body><KeystaticApp /></body>
    </html>
  );
}
