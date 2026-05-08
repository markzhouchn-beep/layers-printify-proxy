export async function POST(request) {
  try {
    const { printifyToken, method = 'GET', path, body: requestBody } = await request.json();
    
    if (!printifyToken || !path) {
      return Response.json({ error: 'Missing required fields: printifyToken, path' }, { status: 400 });
    }
    
    if (!path.startsWith('/')) {
      return Response.json({ error: 'Invalid path' }, { status: 400 });
    }
    
    const url = `https://api.printify.com${path}`;
    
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
    
    return Response.json(data, { status: response.status });
  } catch (error) {
    console.error('Printify proxy error:', error);
    return Response.json({ error: 'Proxy request failed', message: error.message }, { status: 500 });
  }
}
