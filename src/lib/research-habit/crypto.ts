import crypto from 'crypto';

const PII_KEY_VERSION = 'v1';
const SESSION_TOKEN_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const ADMIN_COOKIE_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours

export const HABIT_ADMIN_COOKIE_NAME = 'habit_admin_session';

/**
 * Derive a 32-byte AES-256 key from server-only HABIT_PII_ENCRYPTION_KEY.
 * Accepts:
 *  - 64-character hex string (exact 32 bytes)
 *  - 44-character base64 string decoding to 32 bytes
 *  - Strong passphrase (>= 32 chars), hashed via SHA-256 to 32 bytes
 */
function getPiiKeyBuffer(): Buffer {
  const raw = process.env.HABIT_PII_ENCRYPTION_KEY?.trim() || '';
  if (!raw) {
    throw new Error(
      '서버 환경변수 HABIT_PII_ENCRYPTION_KEY가 설정되어 있지 않습니다. 32바이트(64자리 hex 등) 서버 전용 키를 설정해 주세요.'
    );
  }
  if (/^[0-9a-fA-F]{64}$/.test(raw)) {
    return Buffer.from(raw, 'hex');
  }
  try {
    const b64 = Buffer.from(raw, 'base64');
    if (b64.length === 32 && b64.toString('base64') === raw) {
      return b64;
    }
  } catch {
    // fallback below
  }
  if (raw.length < 32) {
    throw new Error(
      'HABIT_PII_ENCRYPTION_KEY는 최소 32자 이상(권장: 64자리 hex)이어야 합니다.'
    );
  }
  return crypto.createHash('sha256').update(raw, 'utf8').digest();
}

function getSigningSecret(): Buffer {
  const explicit = process.env.HABIT_SESSION_SECRET?.trim();
  if (explicit && explicit.length >= 24) {
    return crypto.createHash('sha256').update(explicit, 'utf8').digest();
  }
  return crypto
    .createHash('sha256')
    .update('habit-session-signing::')
    .update(getPiiKeyBuffer())
    .digest();
}

/**
 * Encrypt sensitive PII (name, student_id) with AES-256-GCM + random 12-byte IV.
 */
export function encryptPii(plaintext: string): {
  encrypted: string;
  keyVersion: string;
} {
  const key = getPiiKeyBuffer();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const ciphertext = Buffer.concat([
    cipher.update(plaintext.trim(), 'utf8'),
    cipher.final(),
  ]);
  const authTag = cipher.getAuthTag();
  return {
    encrypted: `${PII_KEY_VERSION}:${iv.toString('base64')}:${authTag.toString('base64')}:${ciphertext.toString('base64')}`,
    keyVersion: PII_KEY_VERSION,
  };
}

/**
 * Decrypt AES-256-GCM PII payload (server-only, used only on explicit authorized PII export).
 */
export function decryptPii(payload: string): string {
  if (!payload || typeof payload !== 'string') return '';
  const parts = payload.split(':');
  if (parts.length !== 4 || parts[0] !== PII_KEY_VERSION) {
    throw new Error('지원하지 않는 PII 암호문 형식입니다.');
  }
  const key = getPiiKeyBuffer();
  const iv = Buffer.from(parts[1], 'base64');
  const authTag = Buffer.from(parts[2], 'base64');
  const ciphertext = Buffer.from(parts[3], 'base64');

  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(authTag);
  const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
  return decrypted.toString('utf8');
}

/**
 * Irreversible HMAC-SHA256 fingerprint for duplicate checking without storing plain student_id.
 */
export function computeStudentIdHmac(studentId: string): string {
  const normalized = studentId.trim().toUpperCase().replace(/\s+/g, '');
  return crypto
    .createHmac('sha256', getPiiKeyBuffer())
    .update(`student_id::${normalized}`, 'utf8')
    .digest('hex');
}

/**
 * Signed participant session token (binds session_id <-> participant_code without requiring login).
 */
export function signParticipantSessionToken(payload: {
  sessionId: string;
  participantCode: string;
}): string {
  const body = {
    sid: payload.sessionId,
    code: payload.participantCode,
    exp: Date.now() + SESSION_TOKEN_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(body), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyParticipantSessionToken(token: string | null | undefined): {
  valid: boolean;
  sessionId?: string;
  participantCode?: string;
} {
  if (!token || !token.includes('.')) return { valid: false };
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return { valid: false };
  try {
    const expectedSig = crypto
      .createHmac('sha256', getSigningSecret())
      .update(encoded)
      .digest('base64url');
    const sigBuf = Buffer.from(sig, 'utf8');
    const expBuf = Buffer.from(expectedSig, 'utf8');
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return { valid: false };
    }
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!parsed?.sid || !parsed?.code || typeof parsed.exp !== 'number') {
      return { valid: false };
    }
    if (Date.now() > parsed.exp) {
      return { valid: false };
    }
    return {
      valid: true,
      sessionId: String(parsed.sid),
      participantCode: String(parsed.code),
    };
  } catch {
    return { valid: false };
  }
}

/**
 * Verify admin password against server-only hash (`scrypt:<saltHex>:<hashHex>`)
 * or fallback server-only env var (`RESEARCH_HABIT_ADMIN_PASSWORD`) using constant-time comparison.
 */
export function verifyAdminPassword(inputPassword: string): {
  ok: boolean;
  configured: boolean;
} {
  const candidate = inputPassword || '';
  const hashEnv = process.env.RESEARCH_HABIT_ADMIN_PASSWORD_HASH?.trim();

  if (hashEnv) {
    const parts = hashEnv.split(':');
    if (parts.length === 3 && parts[0] === 'scrypt') {
      try {
        const salt = parts[1];
        const expected = Buffer.from(parts[2], 'hex');
        const derived = crypto.scryptSync(candidate, salt, expected.length);
        const ok =
          derived.length === expected.length &&
          crypto.timingSafeEqual(derived, expected);
        return { ok, configured: true };
      } catch {
        return { ok: false, configured: true };
      }
    }
    // Support plain sha256:<hex> format if configured
    if (parts.length === 2 && parts[0] === 'sha256') {
      try {
        const expected = Buffer.from(parts[1], 'hex');
        const derived = crypto.createHash('sha256').update(candidate, 'utf8').digest();
        const ok =
          derived.length === expected.length &&
          crypto.timingSafeEqual(derived, expected);
        return { ok, configured: true };
      } catch {
        return { ok: false, configured: true };
      }
    }
    return { ok: false, configured: false };
  }

  const plainEnv = process.env.RESEARCH_HABIT_ADMIN_PASSWORD?.trim();
  if (plainEnv) {
    const h1 = crypto.createHash('sha256').update(candidate, 'utf8').digest();
    const h2 = crypto.createHash('sha256').update(plainEnv, 'utf8').digest();
    return { ok: crypto.timingSafeEqual(h1, h2), configured: true };
  }

  return { ok: false, configured: false };
}

/**
 * Signed HttpOnly Admin Session Cookie
 */
export function createAdminSessionCookieValue(): string {
  const payload = {
    role: 'habit_admin',
    nonce: crypto.randomBytes(12).toString('hex'),
    exp: Date.now() + ADMIN_COOKIE_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`admin_cookie::${encoded}`)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAdminSessionCookieValue(cookieVal: string | undefined): boolean {
  if (!cookieVal || !cookieVal.includes('.')) return false;
  const [encoded, sig] = cookieVal.split('.');
  if (!encoded || !sig) return false;
  try {
    const expectedSig = crypto
      .createHmac('sha256', getSigningSecret())
      .update(`admin_cookie::${encoded}`)
      .digest('base64url');
    const sigBuf = Buffer.from(sig, 'utf8');
    const expBuf = Buffer.from(expectedSig, 'utf8');
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return false;
    }
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    return parsed?.role === 'habit_admin' && typeof parsed.exp === 'number' && Date.now() <= parsed.exp;
  } catch {
    return false;
  }
}

/**
 * Simple in-memory IP brute-force guard for admin login
 */
const failedLoginMap = new Map<string, { count: number; resetAt: number }>();
const MAX_LOGIN_FAILURES = 10;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;

export function checkAdminLoginRateLimit(ip: string): {
  allowed: boolean;
  retryAfterSec?: number;
} {
  const now = Date.now();
  const rec = failedLoginMap.get(ip);
  if (!rec) return { allowed: true };
  if (now > rec.resetAt) {
    failedLoginMap.delete(ip);
    return { allowed: true };
  }
  if (rec.count >= MAX_LOGIN_FAILURES) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((rec.resetAt - now) / 1000)),
    };
  }
  return { allowed: true };
}

export function recordAdminLoginFailure(ip: string): void {
  const now = Date.now();
  const rec = failedLoginMap.get(ip);
  if (!rec || now > rec.resetAt) {
    failedLoginMap.set(ip, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
  } else {
    rec.count += 1;
    failedLoginMap.set(ip, rec);
  }
}

export function clearAdminLoginFailures(ip: string): void {
  failedLoginMap.delete(ip);
}
