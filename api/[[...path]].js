export const config = {
  runtime: 'edge',
};

const BYBIT_BASE = 'https://api.bybit.com';

export default async function handler(req) {
  const url = new URL(req.url);

  const targetPath = url.pathname.replace('/api', '');
  const targetURL = `${BYBIT_BASE}${targetPath}${url.search}`;

  const bybitResponse = await fetch(targetURL, {
    method: req.method,
    headers: {
      'Content-Type': 'application/json',
      ...(req.headers.get('X-BAPI-API-KEY') && {
        'X-BAPI-API-KEY': req.headers.get('X-BAPI-API-KEY'),
        'X-BAPI-SIGN': req.headers.get('X-BAPI-SIGN'),
        'X-BAPI-TIMESTAMP': req.headers.get('X-BAPI-TIMESTAMP'),
        'X-BAPI-RECV-WINDOW': req.headers.get('X-BAPI-RECV-WINDOW'),
      }),
    },
    body: req.method !== 'GET' ? req.body : undefined,
  });

  const data = await bybitResponse.json();

  return new Response(JSON.stringify(data), {
    status: bybitResponse.status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': '*',
    },
  });
}
