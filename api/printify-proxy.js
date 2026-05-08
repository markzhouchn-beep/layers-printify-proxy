/**
 * Printify API Proxy - Vercel Serverless Function
 * Routes Printify API calls through Vercel's境外 IPs to bypass AliYun 403 restrictions
 * 
 * Usage: POST /api/printify-proxy
 * Headers:
 *   X-Printify-Token: your Printify API token
 *   X-Printify-Method: GET|POST|PUT|DELETE
 *   X-Printify-Path: /v1/shops.json (the API path)
 * Body: JSON (for POST/PUT requests)
 */

export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { 
    printifyToken, 
    method = 'GET', 
    path, 
    body: requestBody 
  } = req.body;

  if (!printifyToken || !path) {
    return res.status(400).json({ 
      error: 'Missing required fields: printifyToken, path' 
    });
  }

  // Validate path to prevent SSRF
  if (!path.startsWith('/')) {
    return res.status(400).json({ error: 'Invalid path' });
  }

  const url = `https://api.printify.com${path}`;

  try {
    const fetchOptions = {
      method,
      headers: {
        'Authorization': `Bearer ${printifyToken}`,
        'Content-Type': 'application/json',
      },
    };

    if (requestBody && ['POST', 'PUT', 'PATCH'].includes(method)) {
      fetchOptions.body = JSON.stringify(requestBody);
    }

    const response = await fetch(url, fetchOptions);
    const data = await response.json();

    return res.status(response.status).json(data);
  } catch (error) {
    console.error('Printify proxy error:', error);
    return res.status(500).json({ 
      error: 'Proxy request failed', 
      message: error.message 
    });
  }
}
