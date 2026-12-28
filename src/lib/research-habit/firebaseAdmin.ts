import { getApps, initializeApp, cert, App } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';

let adminApp: App | null = null;
let adminDb: Firestore | null = null;

function parseServiceAccountFromEnv(): {
  projectId: string;
  clientEmail: string;
  privateKey: string;
} {
  const rawJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON?.trim();
  if (rawJson) {
    let parsed: any = null;
    try {
      const jsonStr = rawJson.startsWith('{')
        ? rawJson
        : Buffer.from(rawJson, 'base64').toString('utf8');
      parsed = JSON.parse(jsonStr);
    } catch {
      throw new Error(
        'FIREBASE_SERVICE_ACCOUNT_JSON 환경변수 형식이 올바르지 않습니다. 서비스 계정 JSON 문자열 또는 Base64 인코딩 문자열을 확인해 주세요.'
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
    process.env.FIREBASE_PROJECT_ID?.trim() ||
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim() ||
    '';
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL?.trim() || '';
  const privateKey = (process.env.FIREBASE_PRIVATE_KEY || '').replace(/\\n/g, '\n');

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
