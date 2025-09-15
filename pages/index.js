export default function Home({ name }) {
  return (
    <main style={{ padding: 24, fontFamily: 'system-ui, sans-serif' }}>
      <h1>Welcome to {name}</h1>
      <p>This static Next.js site was created from Backstage.</p>
      <p>It is set up to be deployed to GitHub Pages.</p>
    </main>
  );
}
