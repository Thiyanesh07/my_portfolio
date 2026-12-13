import Link from "next/link";

export default function NotFound() {
  return (
    <main className="case-study-page">
      <section className="case-study-hero">
        <div className="container">
          <p className="eyebrow">404</p>
          <h1>Page not found</h1>
          <p className="case-study-summary">This portfolio page could not be found.</p>
          <div className="case-study-actions">
            <Link href="/" className="button button-primary">Return to portfolio</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
