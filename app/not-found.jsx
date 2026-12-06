export const metadata = { title: 'Page not found | DeviceBee', description: 'This page could not be found. Return to the DeviceBee home page.', robots: { index: false, follow: false } };
export default function NotFound() {
  return (
    <main style={{ minHeight: '60vh', display: 'grid', placeItems: 'center', textAlign: 'center', padding: 40 }}>
      <div><h1>404</h1><p>This page could not be found.</p><p><a href="/">Back to home</a></p></div>
    </main>
  );
}
