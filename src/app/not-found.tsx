import Link from "next/link";

export default function NotFound() {
  return (
    <section className="nf">
      <h1 className="display">This page doesn’t exist.</h1>
      <Link href="/#work" className="more">
        Back to the work
      </Link>
    </section>
  );
}
