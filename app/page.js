export default function Home() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Layers Printify Proxy</h1>
      <p>Send POST requests to <code>/api/printify-proxy</code> to proxy Printify API calls.</p>
      <pre style={{ background: '#f5f5f5', padding: '1rem', borderRadius: '8px' }}>
{`POST /api/printify-proxy
Content-Type: application/json

{
  "printifyToken": "YOUR_PRINTIFY_TOKEN",
  "method": "GET",
  "path": "/v1/shops.json"
}`}
      </pre>
    </main>
  );
}
