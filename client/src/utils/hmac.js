export async function computeHmac(move, nonce) {
  const encoder = new TextEncoder();
  const key = await window.crypto.subtle.importKey(
    'raw',
    encoder.encode(nonce),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const signature = await window.crypto.subtle.sign('HMAC', key, encoder.encode(move));
  const bytes = new Uint8Array(signature);

  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

export async function verifyCommitment(expectedHmac, move, nonce) {
  if (!expectedHmac || !move || !nonce) {
    return false;
  }

  try {
    const calculatedHmac = await computeHmac(move, nonce);
    return calculatedHmac === expectedHmac;
  } catch {
    return false;
  }
}
