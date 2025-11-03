import Link from 'next/link';

export default function NotFound(){
  return (
    <section className="section stack">
      <h2>Page not found</h2>
      <p className="help">The page you?re looking for doesn?t exist.</p>
      <Link className="btn" href="/">Go home</Link>
    </section>
  );
}
