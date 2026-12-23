import Link from "next/link";

export default function NotFound() {
  return (
    <section className="nf">
      <p className="sec-n">404</p>
      <h1>This sheet is not in the set.</h1>
      <Link href="/#work" className="outlink">
        Back to the work <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
