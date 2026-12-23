import Link from "next/link";

export default function NotFound() {
  return (
    <section className="nf cs-text">
      <p className="cs-kicker">404</p>
      <h1 className="cs-h">This page doesn’t exist.</h1>
      <p>
        <Link href="/#work" className="u">
          Back to the work
        </Link>
      </p>
    </section>
  );
}
