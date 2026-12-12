const api = process.env.NEXT_PUBLIC_API_URL || 'https://backendserver.pe.kr:3000';

export function exchangeString01(text) {
  return String(text ?? '').replace(/'/g, "\\'");
}

export default api;