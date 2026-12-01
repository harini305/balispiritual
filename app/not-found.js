import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <img src="/images/logo.png" alt="Bali Spiritual Journey" width="90" height="90" />
      <h1>This path does not lead anywhere.</h1>
      <p>Return to the Bali Spiritual Journey homepage.</p>
      <Link className="button button-primary" href="/" prefetch={false}>Back to home</Link>
    </main>
  );
}
