import { sha256 as nobleSha256 } from '@noble/hashes/sha2.js'

/**
 * Hashes the UTF-8 encoding of a string with SHA-256. This is the React Native
 * variant, which uses the JavaScript implementation from `@noble/hashes`,
 * since React Native has no WebCrypto digest support.
 *
 * @param options {object}
 * @param options.string {string} The string to hash.
 * @returns {Promise<Uint8Array>} The 32-byte digest.
 */
export async function sha256({
  string
}: {
  string: string
}): Promise<Uint8Array> {
  return nobleSha256(new TextEncoder().encode(string))
}
