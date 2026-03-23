import { initializeApp, getApp, getApps } from 'firebase/app';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  setDoc,
  updateDoc,
} from 'firebase/firestore';

import { applicationsData, type ApplicationStatus, type ApplicantType, type ProjectApplication } from '@/lib/data';

type ListFilters = {
  status?: ApplicationStatus;
  applicantType?: ApplicantType;
  search?: string;
};

type CreateApplicationInput = Omit<
  ProjectApplication,
  'id' | 'status' | 'submittedAt' | 'reviewedBy' | 'reviewedAt' | 'reviewNotes'
>;

type ReviewInput = {
  applicationId: string;
  status: 'approved' | 'rejected';
  reviewNotes: string;
  reviewedBy: string;
};

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

function isFirebaseConfigured() {
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.authDomain &&
      firebaseConfig.projectId &&
      firebaseConfig.storageBucket &&
      firebaseConfig.messagingSenderId &&
      firebaseConfig.appId
  );
}

function getDb() {
  if (!isFirebaseConfigured()) {
    return null;
  }

  const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  return getFirestore(app);
}

let memoryStore: ProjectApplication[] = [...applicationsData];

function sortBySubmissionDateDesc(items: ProjectApplication[]) {
  return [...items].sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
}

function applyFilters(items: ProjectApplication[], filters?: ListFilters) {
  const normalizedSearch = filters?.search?.trim().toLowerCase();

  return items.filter((application) => {
    const statusMatch = filters?.status ? application.status === filters.status : true;
    const typeMatch = filters?.applicantType ? application.applicantType === filters.applicantType : true;
    const searchMatch = normalizedSearch
      ? [
          application.id,
          application.applicantName,
          application.organization,
          application.projectTitle,
          application.state,
          application.focusArea,
        ]
          .join(' ')
          .toLowerCase()
          .includes(normalizedSearch)
      : true;

    return statusMatch && typeMatch && searchMatch;
  });
}

function nextApplicationId(existing: ProjectApplication[]) {
  const maxIdNumber = existing.reduce((maxValue, application) => {
    const numberPart = Number(application.id.replace('APP-NE-', ''));
    if (Number.isNaN(numberPart)) {
      return maxValue;
    }
    return Math.max(maxValue, numberPart);
  }, 0);

  return `APP-NE-${String(maxIdNumber + 1).padStart(3, '0')}`;
}

export async function listApplications(filters?: ListFilters) {
  const db = getDb();

  if (!db) {
    return applyFilters(sortBySubmissionDateDesc(memoryStore), filters);
  }

  const snapshot = await getDocs(collection(db, 'applications'));
  const documents = snapshot.docs
    .map((entry) => entry.data() as ProjectApplication)
    .filter((entry) => Boolean(entry?.id));

  return applyFilters(sortBySubmissionDateDesc(documents), filters);
}

export async function getApplicationByIdFromStore(applicationId: string) {
  const db = getDb();

  if (!db) {
    return memoryStore.find((application) => application.id === applicationId) ?? null;
  }

  const ref = doc(db, 'applications', applicationId);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.data() as ProjectApplication;
}

export async function createApplicationInStore(input: CreateApplicationInput) {
  const existing = await listApplications();
  const id = nextApplicationId(existing);

  const nextApplication: ProjectApplication = {
    id,
    applicantType: input.applicantType,
    applicantName: input.applicantName,
    organization: input.organization,
    email: input.email,
    phone: input.phone,
    state: input.state,
    focusArea: input.focusArea,
    projectTitle: input.projectTitle,
    summary: input.summary,
    requestedSupport: input.requestedSupport,
    submittedAt: new Date().toISOString(),
    status: 'pending',
  };

  const db = getDb();

  if (!db) {
    memoryStore = [nextApplication, ...memoryStore];
    return nextApplication;
  }

  await setDoc(doc(db, 'applications', id), nextApplication);
  return nextApplication;
}

export async function reviewApplicationInStore(input: ReviewInput) {
  const db = getDb();

  if (!db) {
    const applicationIndex = memoryStore.findIndex((entry) => entry.id === input.applicationId);
    if (applicationIndex === -1) {
      return null;
    }

    const nextApplication: ProjectApplication = {
      ...memoryStore[applicationIndex],
      status: input.status,
      reviewedBy: input.reviewedBy,
      reviewedAt: new Date().toISOString(),
      reviewNotes: input.reviewNotes,
    };

    memoryStore = [
      ...memoryStore.slice(0, applicationIndex),
      nextApplication,
      ...memoryStore.slice(applicationIndex + 1),
    ];

    return nextApplication;
  }

  const existing = await getApplicationByIdFromStore(input.applicationId);
  if (!existing) {
    return null;
  }

  const reviewedApplication: ProjectApplication = {
    ...existing,
    status: input.status,
    reviewedBy: input.reviewedBy,
    reviewedAt: new Date().toISOString(),
    reviewNotes: input.reviewNotes,
  };

  await updateDoc(doc(db, 'applications', input.applicationId), {
    status: reviewedApplication.status,
    reviewedBy: reviewedApplication.reviewedBy,
    reviewedAt: reviewedApplication.reviewedAt,
    reviewNotes: reviewedApplication.reviewNotes,
  });

  return reviewedApplication;
}
