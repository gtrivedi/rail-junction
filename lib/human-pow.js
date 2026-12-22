// Lightweight proof-of-work puzzle shared by browser and server.
// Takes ~2-4ms in a normal browser (invisible to humans), works over both HTTP and HTTPS,
// and forces automated scripts to execute JavaScript and spend CPU per token.

export const POW_DIFFICULTY = 12; // 12 leading zero bits (~4,096 hashes on average)

const mixHash = (input) => {
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h1 ^ h2) >>> 0;
};

export const verifyPow = (nonce, solution, difficulty = POW_DIFFICULTY) => {
  if (!nonce || typeof solution !== "string" || solution.length > 24) return false;
  const hash = mixHash(`${nonce}:${solution}`);
  const shift = 32 - difficulty;
  return (hash >>> shift) === 0;
};

export const solvePow = (nonce, difficulty = POW_DIFFICULTY) => {
  const shift = 32 - difficulty;
  for (let attempt = 0; attempt < 250_000; attempt += 1) {
    const candidate = attempt.toString(36);
    if ((mixHash(`${nonce}:${candidate}`) >>> shift) === 0) {
      return candidate;
    }
  }
  return null;
};
