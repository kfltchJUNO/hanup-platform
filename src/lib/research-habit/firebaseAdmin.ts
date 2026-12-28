import { getApps, initializeApp, cert, App } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';

let adminApp: App | null = null;
let adminDb: Firestore | null = null;

function stripOuterQuotes(value: string): string {
  let s = value.replace(/^\uFEFF/, '').trim();
  if (
    (s.startsWith("'") && s.endsWith("'")) ||
    (s.startsWith('"') && s.endsWith('"'))
  ) {
    s = s.slice(1, -1).trim();
  }
  return s;
}

/**
 * Safely parse a JSON service account string even when Vercel/dotenv
 * wraps quotes, double-escapes JSON, embeds raw newlines inside private_key,
 * or base64-encodes with whitespace/line-breaks.
 */
function tryParseServiceAccountJson(raw: string): any | null {
  const candidates: string[] = [];
  const trimmed = raw.replace(/^\uFEFF/, '').trim();
  const unquoted = stripOuterQuotes(trimmed);

  candidates.push(trimmed);
  if (unquoted !== trimmed) candidates.push(unquoted);

  // Base64 decode attempt (strip whitespace/newlines first)
  const compact = unquoted.replace(/\s+/g, '');
  if (!unquoted.startsWith('{') && compact.length > 20) {
    try {
      const decoded = Buffer.from(compact, 'base64').toString('utf8').replace(/^\uFEFF/, '').trim();
      if (decoded.startsWith('{')) {
        candidates.push(decoded);
      }
    } catch {
      // ignore
    }
  }

  for (const cand of candidates) {
    // 1. Direct JSON.parse (handles both plain JSON object and double-encoded JSON string)
    try {
      let parsed = JSON.parse(cand);
      if (typeof parsed === 'string') {
        parsed = JSON.parse(parsed);
      }
      if (parsed && typeof parsed === 'object') return parsed;
    } catch {
      // continue to sanitized attempt
    }

    // 2. Sanitize literal newlines/carriage-returns inside quoted string values (e.g. expanded private_key)
    if (cand.startsWith('{')) {
      try {
        let inString = false;
        let escaped = false;
        let sanitized = '';
        for (let i = 0; i < cand.length; i++) {
          const ch = cand[i];
          if (escaped) {
            sanitized += ch;
            escaped = false;
            continue;
          }
          if (ch === '\\') {
            sanitized += ch;
            escaped = true;
            continue;
          }
          if (ch === '"') {
            inString = !inString;
            sanitized += ch;
            continue;
          }
          if (inString && ch === '\n') {
            sanitized += '\\n';
            continue;
          }
          if (inString && ch === '\r') {
            continue;
          }
          sanitized += ch;
        }
        const parsed = JSON.parse(sanitized);
        if (parsed && typeof parsed === 'object') return parsed;
      } catch {
        // continue
      }
    }
  }

  return null;
}

function parseServiceAccountFromEnv(): {
  projectId: string;
  clientEmail: string;
  privateKey: string;
} {
  const rawJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON?.trim();
  if (rawJson) {
    const parsed = tryParseServiceAccountJson(rawJson);
    if (!parsed) {
      throw new Error(
        'FIREBASE_SERVICE_ACCOUNT_JSON 환경변수 형식이 올바르지 않습니다. (팁: JSON 원문 대신 Base64 1줄 문자열로 변환해 넣거나, FIREBASE_PROJECT_ID / FIREBASE_CLIENT_EMAIL / FIREBASE_PRIVATE_KEY 3개로 분리 등록해 주세요.)'
      );
    }
    const projectId = parsed.project_id || parsed.projectId;
    const clientEmail = parsed.client_email || parsed.clientEmail;
    const privateKey = String(parsed.private_key || parsed.privateKey || '').replace(
      /\\n/g,
      '\n'
    );
    if (!projectId || !clientEmail || !privateKey) {
      throw new Error(
        'FIREBASE_SERVICE_ACCOUNT_JSON에 project_id, client_email, private_key가 모두 포함되어 있어야 합니다.'
      );
    }
    return { projectId, clientEmail, privateKey };
  }

  const projectId =
    stripOuterQuotes(process.env.FIREBASE_PROJECT_ID || '') ||
    stripOuterQuotes(process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '');
  const clientEmail = stripOuterQuotes(process.env.FIREBASE_CLIENT_EMAIL || '');
  const privateKey = stripOuterQuotes(process.env.FIREBASE_PRIVATE_KEY || '').replace(
    /\\n/g,
    '\n'
  );

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error(
      '서버 Firestore 연동을 위한 환경변수가 설정되지 않았습니다. FIREBASE_SERVICE_ACCOUNT_JSON 또는 (FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY)를 설정해 주세요.'
    );
  }

  return { projectId, clientEmail, privateKey };
}

export function getHabitAdminDb(): Firestore {
  if (adminDb) return adminDb;

  const existingApps = getApps();
  const namedApp = existingApps.find((a) => a.name === 'research-habit-admin');
  if (namedApp) {
    adminApp = namedApp;
  } else {
    const creds = parseServiceAccountFromEnv();
    adminApp = initializeApp(
      {
        credential: cert({
          projectId: creds.projectId,
          clientEmail: creds.clientEmail,
          privateKey: creds.privateKey,
        }),
      },
      'research-habit-admin'
    );
  }

  adminDb = getFirestore(adminApp);
  return adminDb;
}
