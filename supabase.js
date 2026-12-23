const origin = 'https://xklrsnqocpcgtwjsdrgv.supabase.co';
const publishableKey = 'sb_publishable_bGB_MPUQTP79kMH1DQQNeA_Sba3U_Vx';
export const storage = origin + '/storage/v1';

export async function request(path, { token, json, headers, ...options } = {}) {
  const response = await fetch(origin + path, {
    ...options,
    body: json === undefined ? options.body : JSON.stringify(json),
    headers: {
      apikey: publishableKey,
      ...(token && { Authorization: 'Bearer ' + token }),
      ...(json !== undefined && { 'Content-Type': 'application/json' }),
      ...headers
    }
  });
  if (!response.ok) throw new Error('Request failed: ' + response.status);
  if (response.status !== 204 && response.headers.get('content-type')?.includes('application/json')) {
    return response.json();
  }
}
