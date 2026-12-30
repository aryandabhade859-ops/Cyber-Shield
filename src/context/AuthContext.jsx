import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  query,
  where,
  addDoc,
} from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../config/firebase';
import { INITIAL_DEMO_ASSESSMENTS, INITIAL_DEMO_ORGS } from '../data/demoData';
import { calculateAssessmentScore } from '../utils/scoringEngine';

const AuthContext = createContext(null);

const STORAGE_KEYS = {
  session: 'cybershield_demo_session',
  orgs: 'cybershield_demo_orgs',
  assessments: 'cybershield_demo_assessments',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function friendlyFirebaseError(err) {
  const code = err?.code || '';
  switch (code) {
    case 'auth/email-already-in-use':
      return 'An account with this email already exists.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters long.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email or password. Please check and try again.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    default:
      return err?.message || 'Something went wrong. Please try again.';
  }
}

export function AuthProvider({ children }) {
  const isDemoMode = !isFirebaseConfigured || !auth || !db;

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [orgs, setOrgs] = useState(() => readStorage(STORAGE_KEYS.orgs, INITIAL_DEMO_ORGS));
  const [assessments, setAssessments] = useState(() =>
    readStorage(STORAGE_KEYS.assessments, INITIAL_DEMO_ASSESSMENTS)
  );

  // Sync demo data to localStorage
  useEffect(() => {
    if (isDemoMode) {
      writeStorage(STORAGE_KEYS.orgs, orgs);
    }
  }, [isDemoMode, orgs]);

  useEffect(() => {
    if (isDemoMode) {
      writeStorage(STORAGE_KEYS.assessments, assessments);
    }
  }, [isDemoMode, assessments]);

  // Hydrate initial session (Demo Mode or Firebase Auth)
  useEffect(() => {
    if (isDemoMode) {
      const savedSessionId = readStorage(STORAGE_KEYS.session, null);
      if (savedSessionId) {
        const storedOrgs = readStorage(STORAGE_KEYS.orgs, INITIAL_DEMO_ORGS);
        const found = storedOrgs.find((o) => o.id === savedSessionId) || null;
        setUser(found);
      }
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        setUser(null);
        setLoading(false);
        return;
      }
      try {
        const orgSnap = await getDoc(doc(db, 'organizations', fbUser.uid));
        if (orgSnap.exists()) {
          setUser({ id: fbUser.uid, ...orgSnap.data() });
        } else {
          setUser({
            id: fbUser.uid,
            name: fbUser.displayName || 'Organization',
            type: 'NGO',
            email: fbUser.email,
            contactPerson: fbUser.displayName || 'Member',
            employees: 1,
            role: 'org',
          });
        }
      } catch (err) {
        console.error('[CyberShield] Error loading organization profile:', err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [isDemoMode]);

  /**
   * Register a new organization.
   * NOTE: Raw passwords are ONLY sent to Firebase Auth (never stored in Firestore or localStorage!).
   */
  const register = useCallback(
    async ({ name, type, email, contactPerson, employees, password }) => {
      const cleanEmail = email.trim().toLowerCase();
      const orgData = {
        name: name.trim(),
        type: type === 'Small Business' ? 'Small Business' : 'NGO',
        email: cleanEmail,
        contactPerson: contactPerson.trim(),
        employees: Math.max(1, Number(employees) || 1),
        role: 'org', // Never allow self-promotion to admin on client
        createdAt: new Date().toISOString(),
      };

      if (isDemoMode) {
        if (orgs.some((o) => o.email.toLowerCase() === cleanEmail)) {
          throw new Error('This email is already registered in demo mode. Please sign in instead.');
        }
        const newOrg = {
          id: `org_${Date.now()}`,
          ...orgData,
        };
        setOrgs((prev) => [...prev, newOrg]);
        setUser(newOrg);
        writeStorage(STORAGE_KEYS.session, newOrg.id);
        // Password intentionally discarded in Demo Mode (never stored!)
        return newOrg;
      }

      try {
        const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
        await setDoc(doc(db, 'organizations', cred.user.uid), orgData);
        const created = { id: cred.user.uid, ...orgData };
        setUser(created);
        return created;
      } catch (err) {
        throw new Error(friendlyFirebaseError(err));
      }
    },
    [isDemoMode, orgs]
  );

  /** Sign in with email & password (Demo Mode accepts any registered demo email without storing password) */
  const login = useCallback(
    async ({ email, password }) => {
      const cleanEmail = email.trim().toLowerCase();

      if (isDemoMode) {
        const found = orgs.find((o) => o.email.toLowerCase() === cleanEmail);
        if (!found) {
          throw new Error(
            'Email not found in Demo Mode. Use "demo@sevagram.org", "admin@cybershield.demo", or register a new organization.'
          );
        }
        if (!password || password.length < 4) {
          throw new Error('Please enter a password (at least 4 characters for demo login).');
        }
        setUser(found);
        writeStorage(STORAGE_KEYS.session, found.id);
        return found;
      }

      try {
        const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
        const orgSnap = await getDoc(doc(db, 'organizations', cred.user.uid));
        const profile = orgSnap.exists()
          ? { id: cred.user.uid, ...orgSnap.data() }
          : { id: cred.user.uid, email: cleanEmail, name: 'Organization', role: 'org' };
        setUser(profile);
        return profile;
      } catch (err) {
        throw new Error(friendlyFirebaseError(err));
      }
    },
    [isDemoMode, orgs]
  );

  /** Quick 1-click demo login for hackathon judges */
  const loginAsDemo = useCallback(
    (role = 'org') => {
      if (!isDemoMode) return null;
      const targetEmail = role === 'admin' ? 'admin@cybershield.demo' : 'demo@sevagram.org';
      const found =
        orgs.find((o) => o.email.toLowerCase() === targetEmail) ||
        INITIAL_DEMO_ORGS.find((o) => o.email.toLowerCase() === targetEmail);
      if (found) {
        setUser(found);
        writeStorage(STORAGE_KEYS.session, found.id);
      }
      return found;
    },
    [isDemoMode, orgs]
  );

  const logout = useCallback(async () => {
    if (isDemoMode) {
      setUser(null);
      try {
        localStorage.removeItem(STORAGE_KEYS.session);
      } catch {
        // ignore
      }
      return;
    }
    await firebaseSignOut(auth);
    setUser(null);
  }, [isDemoMode]);

  /** Save a completed cybersecurity assessment */
  const saveAssessment = useCallback(
    async (answers) => {
      if (!user) throw new Error('Please sign in to save your assessment.');
      const scored = calculateAssessmentScore(answers);

      const record = {
        orgId: user.id,
        orgName: user.name,
        orgType: user.type,
        date: new Date().toISOString(),
        answers,
        overallScore: scored.overallScore,
        riskLevel: scored.riskLevel,
        riskKey: scored.riskKey,
        categoryScores: scored.categoryScores.map((c) => ({
          id: c.id,
          score: c.score,
          label: c.label,
          shortLabel: c.shortLabel,
          color: c.color,
        })),
        weaknessCount: scored.weaknesses.length,
        completedChecklist: [],
        mode: isDemoMode ? 'demo' : 'live',
      };

      if (isDemoMode) {
        const saved = { id: `asmt_${Date.now()}`, ...record };
        setAssessments((prev) => [...prev, saved]);
        return saved;
      }

      const ref = await addDoc(collection(db, 'assessments'), record);
      const saved = { id: ref.id, ...record };
      setAssessments((prev) => [...prev, saved]);
      return saved;
    },
    [isDemoMode, user]
  );

  /** Fetch assessments scoped to the currently logged-in organization */
  const fetchOrgAssessments = useCallback(
    async (orgId) => {
      const targetId = orgId || user?.id;
      if (!targetId) return [];

      if (isDemoMode) {
        return assessments
          .filter((a) => a.orgId === targetId)
          .sort((a, b) => new Date(b.date) - new Date(a.date));
      }

      const q = query(collection(db, 'assessments'), where('orgId', '==', targetId));
      const snap = await getDocs(q);
      return snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => new Date(b.date) - new Date(a.date));
    },
    [isDemoMode, assessments, user?.id]
  );

  /** Toggle a recommendation checklist item as completed/pending */
  const toggleChecklistItem = useCallback(
    async (assessmentId, recId) => {
      if (!assessmentId || !recId) return;

      const target = assessments.find((a) => a.id === assessmentId);
      if (isDemoMode) {
        setAssessments((prev) =>
          prev.map((a) => {
            if (a.id !== assessmentId) return a;
            const current = new Set(a.completedChecklist || []);
            if (current.has(recId)) current.delete(recId);
            else current.add(recId);
            return { ...a, completedChecklist: Array.from(current) };
          })
        );
        return;
      }

      const existing = target?.completedChecklist || [];
      const next = existing.includes(recId)
        ? existing.filter((x) => x !== recId)
        : [...existing, recId];

      await updateDoc(doc(db, 'assessments', assessmentId), { completedChecklist: next });
      setAssessments((prev) =>
        prev.map((a) => (a.id === assessmentId ? { ...a, completedChecklist: next } : a))
      );
    },
    [isDemoMode, assessments]
  );

  /** Update organization profile (cannot change role or email) */
  const updateProfile = useCallback(
    async ({ name, type, contactPerson, employees, location }) => {
      if (!user) return null;
      const patch = {
        name: name.trim(),
        type: type === 'Small Business' ? 'Small Business' : 'NGO',
        contactPerson: contactPerson.trim(),
        employees: Math.max(1, Number(employees) || 1),
        ...(location !== undefined ? { location: location.trim() } : {}),
      };

      if (isDemoMode) {
        const updated = { ...user, ...patch };
        setUser(updated);
        setOrgs((prev) => prev.map((o) => (o.id === user.id ? updated : o)));
        return updated;
      }

      await updateDoc(doc(db, 'organizations', user.id), patch);
      const updated = { ...user, ...patch };
      setUser(updated);
      return updated;
    },
    [isDemoMode, user]
  );

  /** Admin-only platform analytics data fetch */
  const fetchAdminData = useCallback(async () => {
    if (user?.role !== 'admin') {
      throw new Error('Unauthorized: Admin access required.');
    }

    if (isDemoMode) {
      return { organizations: orgs, assessments };
    }

    const [orgSnap, asmtSnap] = await Promise.all([
      getDocs(collection(db, 'organizations')),
      getDocs(collection(db, 'assessments')),
    ]);
    return {
      organizations: orgSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
      assessments: asmtSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
    };
  }, [isDemoMode, user?.role, orgs, assessments]);

  /** Reset Demo Mode localStorage back to fresh hackathon sample data */
  const resetDemoData = useCallback(() => {
    if (!isDemoMode) return;
    setOrgs(INITIAL_DEMO_ORGS);
    setAssessments(INITIAL_DEMO_ASSESSMENTS);
    writeStorage(STORAGE_KEYS.orgs, INITIAL_DEMO_ORGS);
    writeStorage(STORAGE_KEYS.assessments, INITIAL_DEMO_ASSESSMENTS);
    const current = INITIAL_DEMO_ORGS.find((o) => o.id === user?.id) || INITIAL_DEMO_ORGS[0];
    setUser(current);
    writeStorage(STORAGE_KEYS.session, current.id);
  }, [isDemoMode, user?.id]);

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isDemoMode,
        isAdmin,
        orgs,
        assessments,
        register,
        login,
        loginAsDemo,
        logout,
        saveAssessment,
        fetchOrgAssessments,
        toggleChecklistItem,
        updateProfile,
        fetchAdminData,
        resetDemoData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
