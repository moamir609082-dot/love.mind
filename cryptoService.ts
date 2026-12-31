/**
 * LAPKUT Secret Code — 100% Offline AES-256-GCM + Lossless Emoji Encoding Service
 *
 * Uses the native browser Web Crypto API (zero external dependencies, zero network calls).
 *
 * Binary payload layout before encoding:
 *   [0]      Version byte (0x01)
 *   [1]      PBKDF2 iteration preset (0x01 = 100k, 0x02 = 200k, 0x03 = 310k)
 *   [2..17]  16-byte random salt (CSPRNG)
 *   [18..29] 12-byte random IV/nonce for AES-256-GCM (CSPRNG)
 *   [30..]   AES-256-GCM ciphertext + 16-byte authentication tag
 *
 * Output Encoding:
 *   - 'emoji'  (default): Bijective 6-bit-per-emoji encoding over 64 curated, single-base-codepoint
 *                         romantic & sparkling emojis. Every bit of real encrypted data maps
 *                         deterministically to exact emojis — zero randomness, 100% reversible.
 *   - 'base64' (optional): Standard Base64 string.
 *
 * Decoding automatically detects Emoji Code or legacy Base64 and supports optional LAPKUT# prefix,
 * whitespace, and variation-selector normalization so chat apps never break decryption.
 */

export type IterationPreset = 1 | 2 | 3;
export type OutputFormat = 'emoji' | 'base64';

export const ITERATION_PRESETS: Record<
  IterationPreset,
  { iterations: number; label: string; detail: string }
> = {
  1: { iterations: 100_000, label: 'Standard', detail: '100,000 PBKDF2 rounds' },
  2: { iterations: 200_000, label: 'Strong', detail: '200,000 PBKDF2 rounds' },
  3: { iterations: 310_000, label: 'Maximum', detail: '310,000 PBKDF2 rounds' },
};

/**
 * Exactly 64 distinct, single-base-codepoint romantic, floral, sparkle, royal & lock emojis.
 * Zero ZWJ sequences, zero skin-tone modifiers, zero duplicate base codepoints.
 * Matches crypto_service.dart in the downloadable Flutter project byte-for-byte.
 */
export const EMOJI_ALPHABET: readonly string[] = [
  // 0..15 — Hearts & Romance
  '💖', '💗', '💓', '💞', '💕', '💘', '💝', '💜',
  '💙', '💛', '💚', '🧡', '💟', '💌', '💋', '❤️',
  // 16..31 — Flowers & Affection
  '🌹', '🌷', '🌸', '🌺', '🌻', '🌼', '💐', '😘',
  '🥰', '😍', '😊', '🤗', '😇', '🤩', '🎀', '🎁',
  // 32..47 — Sparkles, Gems & Sky
  '✨', '💎', '👑', '💍', '🌟', '⭐', '💫', '🌙',
  '🌈', '🦋', '🔮', '🎆', '🎇', '🎉', '🎊', '🎈',
  // 48..63 — Secret Locks, Keys & Sweet Symbols
  '🔐', '🔒', '🔓', '🔑', '🎵', '🎶', '🕊️', '🦢',
  '🍀', '🍒', '🍓', '🍫', '🧁', '🥂', '🔥', '⚡',
];

function stripVariationSelectors(text: string): string {
  return text.replace(/[\uFE0E\uFE0F]/g, '');
}

// Lookup map keyed by base codepoint string (immune to chat apps stripping U+FE0F)
const EMOJI_TO_INDEX: ReadonlyMap<string, number> = new Map(
  EMOJI_ALPHABET.map((emoji, index) => [stripVariationSelectors(emoji), index])
);

const FORMAT_VERSION = 0x01;
const SALT_LENGTH = 16;
const IV_LENGTH = 12;
const AUTH_TAG_LENGTH = 16;
const HEADER_LENGTH = 2 + SALT_LENGTH + IV_LENGTH; // 30 bytes
const MIN_PAYLOAD_LENGTH = HEADER_LENGTH + AUTH_TAG_LENGTH;
export const CODE_PREFIX = 'LAPKUT#';

const encoder = new TextEncoder();
const decoder = new TextDecoder('utf-8', { fatal: true });

export interface EncryptOptions {
  preset?: IterationPreset;
  includePrefix?: boolean;
  format?: OutputFormat;
}

export interface EncryptResult {
  code: string;
  base64: string;
  emojiCode: string;
  emojiCount: number;
  format: OutputFormat;
  iterations: number;
  byteLength: number;
}

export interface DecryptResult {
  message: string;
  iterations: number;
  detectedFormat: OutputFormat;
}

export interface PasswordStrength {
  score: 0 | 1 | 2 | 3 | 4;
  label: string;
  colorClass: string;
}

export class LapkutCryptoError extends Error {
  constructor(
    message: string,
    public readonly reason: 'WRONG_PASSWORD' | 'INVALID_FORMAT' | 'EMPTY_INPUT'
  ) {
    super(message);
    this.name = 'LapkutCryptoError';
  }
}

/**
 * Lossless 6-bit-per-symbol Emoji Encoder.
 * Converts real encrypted bytes deterministically into space-separated emojis.
 */
export function encodeBytesToEmoji(bytes: Uint8Array): { text: string; count: number } {
  const symbols: string[] = [];
  let bitBuffer = 0;
  let bitCount = 0;

  for (let i = 0; i < bytes.length; i++) {
    bitBuffer = (bitBuffer << 8) | bytes[i];
    bitCount += 8;
    while (bitCount >= 6) {
      bitCount -= 6;
      const index = (bitBuffer >> bitCount) & 0x3f;
      symbols.push(EMOJI_ALPHABET[index]);
    }
  }

  if (bitCount > 0) {
    const index = (bitBuffer << (6 - bitCount)) & 0x3f;
    symbols.push(EMOJI_ALPHABET[index]);
  }

  return { text: symbols.join(' '), count: symbols.length };
}

/**
 * Lossless 6-bit-per-symbol Emoji Decoder.
 * Strips whitespace, newlines, optional LAPKUT# prefix, and variation selectors.
 */
export function decodeEmojiToBytes(rawInput: string): Uint8Array {
  let cleaned = rawInput.trim();
  if (cleaned.toUpperCase().startsWith(CODE_PREFIX)) {
    cleaned = cleaned.slice(CODE_PREFIX.length);
  }
  cleaned = stripVariationSelectors(cleaned.replace(/\s+/g, ''));

  const tokens = Array.from(cleaned);
  if (tokens.length === 0) {
    throw new LapkutCryptoError('Wrong Password! Unable to Decode.', 'INVALID_FORMAT');
  }

  const expectedByteLength = Math.floor((tokens.length * 6) / 8);
  const bytes = new Uint8Array(expectedByteLength);

  let bitBuffer = 0;
  let bitCount = 0;
  let outIndex = 0;

  for (const token of tokens) {
    const val = EMOJI_TO_INDEX.get(token);
    if (val === undefined) {
      throw new LapkutCryptoError('Wrong Password! Unable to Decode.', 'INVALID_FORMAT');
    }
    bitBuffer = (bitBuffer << 6) | val;
    bitCount += 6;
    if (bitCount >= 8) {
      bitCount -= 8;
      bytes[outIndex++] = (bitBuffer >> bitCount) & 0xff;
    }
  }

  // Ensure leftover padding bits (0, 2, or 4 bits) are strictly zero
  if (bitCount > 0) {
    const mask = (1 << bitCount) - 1;
    if ((bitBuffer & mask) !== 0) {
      throw new LapkutCryptoError('Wrong Password! Unable to Decode.', 'INVALID_FORMAT');
    }
  }

  return bytes;
}

/**
 * Detects whether a pasted secret code uses Emoji Encoding or legacy Base64.
 */
export function isEmojiEncodedString(rawInput: string): boolean {
  let cleaned = rawInput.trim();
  if (cleaned.toUpperCase().startsWith(CODE_PREFIX)) {
    cleaned = cleaned.slice(CODE_PREFIX.length);
  }
  cleaned = stripVariationSelectors(cleaned.replace(/\s+/g, ''));
  if (!cleaned) return false;
  const firstToken = Array.from(cleaned)[0];
  return EMOJI_TO_INDEX.has(firstToken);
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

function base64ToBytes(rawInput: string): Uint8Array {
  let cleaned = rawInput.trim().replace(/\s+/g, '');
  if (cleaned.toUpperCase().startsWith(CODE_PREFIX)) {
    cleaned = cleaned.slice(CODE_PREFIX.length);
  }
  cleaned = cleaned.replace(/-/g, '+').replace(/_/g, '/');
  const padRemainder = cleaned.length % 4;
  if (padRemainder === 2) cleaned += '==';
  else if (padRemainder === 3) cleaned += '=';
  else if (padRemainder === 1) {
    throw new LapkutCryptoError('Wrong Password! Unable to Decode.', 'INVALID_FORMAT');
  }

  let binary: string;
  try {
    binary = atob(cleaned);
  } catch {
    throw new LapkutCryptoError('Wrong Password! Unable to Decode.', 'INVALID_FORMAT');
  }

  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function toArrayBuffer(view: Uint8Array): ArrayBuffer {
  const copy = new Uint8Array(view.byteLength);
  copy.set(view);
  return copy.buffer;
}

async function deriveAesKey(
  password: string,
  salt: Uint8Array,
  iterations: number,
  usage: KeyUsage[]
): Promise<CryptoKey> {
  const passwordKey = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveKey']
  );

  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: toArrayBuffer(salt),
      iterations,
      hash: 'SHA-256',
    },
    passwordKey,
    {
      name: 'AES-GCM',
      length: 256,
    },
    false,
    usage
  );
}

/**
 * Encrypts a secret UTF-8 message using AES-256-GCM with a PBKDF2-SHA256 derived key
 * and encodes the exact encrypted payload as a unique romantic Emoji Code (or Base64).
 */
export async function encryptMessage(
  message: string,
  password: string,
  options: EncryptOptions = {}
): Promise<EncryptResult> {
  if (!password) {
    throw new LapkutCryptoError('Please enter a password first.', 'EMPTY_INPUT');
  }
  if (!message) {
    throw new LapkutCryptoError('Please enter a secret message to encode.', 'EMPTY_INPUT');
  }

  const preset: IterationPreset = options.preset ?? 1;
  const format: OutputFormat = options.format ?? 'emoji';
  const iterations = ITERATION_PRESETS[preset].iterations;

  const salt = crypto.getRandomValues(new Uint8Array(SALT_LENGTH));
  const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH));
  const key = await deriveAesKey(password, salt, iterations, ['encrypt']);

  const plaintextBytes = encoder.encode(message);
  const cipherBuffer = await crypto.subtle.encrypt(
    {
      name: 'AES-GCM',
      iv: toArrayBuffer(iv),
      tagLength: 128,
    },
    key,
    plaintextBytes
  );

  const cipherBytes = new Uint8Array(cipherBuffer);
  const payload = new Uint8Array(HEADER_LENGTH + cipherBytes.length);
  payload[0] = FORMAT_VERSION;
  payload[1] = preset;
  payload.set(salt, 2);
  payload.set(iv, 2 + SALT_LENGTH);
  payload.set(cipherBytes, HEADER_LENGTH);

  const base64 = bytesToBase64(payload);
  const emoji = encodeBytesToEmoji(payload);
  const rawCode = format === 'emoji' ? emoji.text : base64;
  const code = options.includePrefix
    ? format === 'emoji'
      ? `${CODE_PREFIX} ${rawCode}`
      : `${CODE_PREFIX}${rawCode}`
    : rawCode;

  return {
    code,
    base64,
    emojiCode: emoji.text,
    emojiCount: emoji.count,
    format,
    iterations,
    byteLength: payload.byteLength,
  };
}

/**
 * Decrypts either an Emoji Code or legacy Base64 LAPKUT secret code using the password.
 * Throws LapkutCryptoError("Wrong Password! Unable to Decode.") on any mismatch or corruption.
 */
export async function decryptMessage(
  encodedCode: string,
  password: string
): Promise<DecryptResult> {
  if (!password) {
    throw new LapkutCryptoError('Please enter the password.', 'EMPTY_INPUT');
  }
  if (!encodedCode.trim()) {
    throw new LapkutCryptoError('Please paste an encrypted code.', 'EMPTY_INPUT');
  }

  const detectedFormat: OutputFormat = isEmojiEncodedString(encodedCode)
    ? 'emoji'
    : 'base64';

  const payload =
    detectedFormat === 'emoji'
      ? decodeEmojiToBytes(encodedCode)
      : base64ToBytes(encodedCode);

  if (payload.length < MIN_PAYLOAD_LENGTH) {
    throw new LapkutCryptoError('Wrong Password! Unable to Decode.', 'INVALID_FORMAT');
  }

  const version = payload[0];
  const presetByte = payload[1] as IterationPreset;
  const presetConfig = ITERATION_PRESETS[presetByte];

  if (version !== FORMAT_VERSION || !presetConfig) {
    throw new LapkutCryptoError('Wrong Password! Unable to Decode.', 'INVALID_FORMAT');
  }

  const salt = payload.subarray(2, 2 + SALT_LENGTH);
  const iv = payload.subarray(2 + SALT_LENGTH, HEADER_LENGTH);
  const cipherBytes = payload.subarray(HEADER_LENGTH);

  try {
    const key = await deriveAesKey(password, salt, presetConfig.iterations, ['decrypt']);
    const decryptedBuffer = await crypto.subtle.decrypt(
      {
        name: 'AES-GCM',
        iv: toArrayBuffer(iv),
        tagLength: 128,
      },
      key,
      toArrayBuffer(cipherBytes)
    );

    const message = decoder.decode(decryptedBuffer);
    return {
      message,
      iterations: presetConfig.iterations,
      detectedFormat,
    };
  } catch {
    throw new LapkutCryptoError('Wrong Password! Unable to Decode.', 'WRONG_PASSWORD');
  }
}

export function getPasswordStrength(password: string): PasswordStrength {
  if (!password) {
    return { score: 0, label: '', colorClass: 'bg-white/10' };
  }
  let points = 0;
  if (password.length >= 6) points++;
  if (password.length >= 10) points++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) points++;
  if (/\d/.test(password)) points++;
  if (/[^a-zA-Z0-9]/.test(password)) points++;

  if (points <= 1) {
    return { score: 1, label: 'Weak', colorClass: 'bg-rose-500' };
  }
  if (points === 2) {
    return { score: 2, label: 'Fair', colorClass: 'bg-amber-400' };
  }
  if (points <= 4) {
    return { score: 3, label: 'Strong', colorClass: 'bg-cyan-400' };
  }
  return { score: 4, label: 'Very Strong', colorClass: 'bg-emerald-400' };
}
