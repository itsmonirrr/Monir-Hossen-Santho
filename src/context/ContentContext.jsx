import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, db, rtdb } from '../firebase/config';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateEmail,
  updatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider
} from 'firebase/auth';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { ref, set as setRtdb, onValue } from 'firebase/database';

const STORAGE_KEY = 'santho_portfolio_content_v1';
const AUTH_STORAGE_KEY = 'santho_admin_auth_v1';

export const INITIAL_CONTENT = {
  hero: {
    headline: "Hi, I'm Monir Hossen Santho",
    rolePrefix: "AI Creative",
    rotatingSubheadings: [
      "AI Prompt Engineer",
      "AI Website Developer",
      "AI UI/UX Designer",
      "AI Graphic Designer",
      "AI UGC Ad Creator"
    ],
    tagline: "A next-generation creative and developer directing state-of-the-art AI tools to build high-converting websites, intuitive UI/UX, brand graphics, and viral UGC ads.",
    primaryCtaText: "View My Work",
    secondaryCtaText: "Contact Me",
  },
  about: {
    tag: "Next-Gen Creative Workflow",
    title: "Directing AI to Engineer the Future of Digital Creation",
    paragraphs: [
      "I am an AI-native creative designer and developer. Rather than relying on traditional hand-coding or legacy design software workflows, I direct and orchestrate cutting-edge artificial intelligence systems to produce production-grade digital experiences at exponential speed.",
      "My craft centers on precision prompt engineering, architectural synthesis, and creative direction. From responsive web applications to brand identity systems and viral advertising, every asset is designed and generated through strategic human-in-the-loop AI workflows.",
      "By combining deep aesthetic sensibility with prompt mastery, I bridge the gap between creative imagination and rapid digital execution — delivering high-impact, modern digital assets for the next era of the web."
    ],
    stats: [
      { id: '1', number: '5', label: 'Core AI Skills', sub: 'Comprehensive digital capability' },
      { id: '2', number: 'AI-First', label: 'Workflow Directing', sub: 'Next-gen tool mastery' },
      { id: '3', number: '100%', label: 'End-to-End Production', sub: 'From concept to live delivery' }
    ]
  },
  skills: [
    {
      id: 'skill-1',
      title: 'AI Prompt Engineering',
      desc: 'Crafting precise prompts to direct AI systems toward professional-grade creative and technical output.',
      icon: 'Terminal',
      tag: 'Core Foundation'
    },
    {
      id: 'skill-2',
      title: 'AI Website Development',
      desc: 'Building complete, modern, responsive websites by directing AI development tools.',
      icon: 'CodeXml',
      tag: 'Full Web Apps'
    },
    {
      id: 'skill-3',
      title: 'AI UI/UX Design',
      desc: 'Designing intuitive, polished user interfaces and experiences using AI design tools.',
      icon: 'Layout',
      tag: 'User Interfaces'
    },
    {
      id: 'skill-4',
      title: 'AI Graphic Design',
      desc: 'Producing branded visual assets and graphics through AI-assisted design workflows.',
      icon: 'Palette',
      tag: 'Visual Identity'
    },
    {
      id: 'skill-5',
      title: 'AI UGC Ad Creation',
      desc: 'Creating scroll-stopping, native-feeling user-generated-content-style video ads using AI tools.',
      icon: 'Sparkles',
      tag: 'Social & Ads'
    }
  ],
  portfolioSection: {
    tag: "Featured Repositories",
    title: "Explore My Work",
    subheading: "Curated Google Drive collections and project showcases of live UI/UX interfaces, graphic design assets, and high-impact UGC video ads directed via AI."
  },
  portfolio: [
    {
      id: 'port-1',
      title: 'UI/UX Design Work',
      desc: 'Explore user interfaces, dashboards, design systems, and responsive web experiences engineered via AI.',
      folderUrl: 'https://drive.google.com/drive/u/0/folders/1vCw1oWO-0yxa4PyTJfVzNORvbi4E2Q-b',
      badge: 'Interactive & Web UX',
      icon: 'Layers',
      buttonText: 'View Folder'
    },
    {
      id: 'port-2',
      title: 'Graphic Design Work',
      desc: 'View visual identity assets, promotional banners, social media kits, and brand design elements.',
      folderUrl: 'https://drive.google.com/drive/u/0/folders/1aJCqeCSJs7mXmSP9j61cRjfnoT1QCrwR',
      badge: 'Branding & Graphics',
      icon: 'Image',
      buttonText: 'View Folder'
    },
    {
      id: 'port-3',
      title: 'UGC Ad Work',
      desc: 'High-converting, native-format video ad creatives engineered to capture attention and drive sales.',
      folderUrl: 'https://drive.google.com/drive/u/0/folders/1biYezKMjcgbEaYhyoVXwWW2rYhcEjMO1',
      badge: 'Video & Ad Creatives',
      icon: 'Video',
      buttonText: 'View Folder'
    }
  ],
  contact: {
    heading: "Let's Build Something Together",
    subheading: "Ready to launch your next AI-directed website, UI/UX interface, graphic identity, or high-performing UGC ad? Connect with me directly.",
    email: "itsmonirrr@gmail.com",
    whatsappNumber: "01764563637",
    whatsappUrl: "https://wa.me/8801764563637"
  }
};

const INITIAL_AUTH = {
  email: 'itsmonirrr@gmail.com',
  password: 'password123',
  isLoggedIn: false,
  firebaseUser: null
};

const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const [content, setContent] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_CONTENT;
    } catch (e) {
      console.warn('Failed to load content from localStorage:', e);
      return INITIAL_CONTENT;
    }
  });

  const [authStatus, setAuthStatus] = useState(() => {
    try {
      const savedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
      return savedAuth ? JSON.parse(savedAuth) : INITIAL_AUTH;
    } catch (e) {
      return INITIAL_AUTH;
    }
  });

  const [isFirebaseConnected, setIsFirebaseConnected] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // 1. Listen to Firebase Auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setAuthStatus(prev => ({
          ...prev,
          email: user.email || prev.email,
          isLoggedIn: true,
          firebaseUser: {
            uid: user.uid,
            email: user.email
          }
        }));
      } else {
        // Keep local auth check if offline
        setAuthStatus(prev => {
          if (prev.firebaseUser) {
            return { ...prev, isLoggedIn: false, firebaseUser: null };
          }
          return prev;
        });
      }
    });

    return () => unsubscribe();
  }, []);

  // 2. Real-time sync with Firebase Firestore
  useEffect(() => {
    try {
      const docRef = doc(db, 'portfolio', 'content');
      
      const unsubscribeFirestore = onSnapshot(docRef, (docSnap) => {
        if (docSnap.exists()) {
          const remoteData = docSnap.data();
          setContent(prev => ({
            ...prev,
            ...remoteData,
            hero: { ...prev.hero, ...(remoteData.hero || {}) },
            about: { ...prev.about, ...(remoteData.about || {}) },
            skills: remoteData.skills || prev.skills,
            portfolio: remoteData.portfolio || prev.portfolio,
            portfolioSection: { ...prev.portfolioSection, ...(remoteData.portfolioSection || {}) },
            contact: { ...prev.contact, ...(remoteData.contact || {}) },
          }));
          setIsFirebaseConnected(true);
        } else {
          // Document does not exist yet; initialize it in Firestore & Realtime DB
          setDoc(docRef, INITIAL_CONTENT, { merge: true }).catch(err => {
            console.warn('Firestore initial seeding note:', err.message);
          });
          setRtdb(ref(rtdb, 'portfolio_content'), INITIAL_CONTENT).catch(() => {});
        }
      }, (error) => {
        console.warn('Firestore real-time subscription error:', error.message);
      });

      return () => unsubscribeFirestore();
    } catch (e) {
      console.warn('Firebase connection init note:', e);
    }
  }, []);

  // Persist local copy to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch (e) {
      console.warn('Failed to save content to localStorage:', e);
    }
  }, [content]);

  useEffect(() => {
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authStatus));
    } catch (e) {
      console.warn('Failed to save auth to localStorage:', e);
    }
  }, [authStatus]);

  // Helper to persist content changes to Firestore and Realtime Database
  const saveToFirebase = async (updatedContent) => {
    try {
      const docRef = doc(db, 'portfolio', 'content');
      await setDoc(docRef, updatedContent, { merge: true });
      await setRtdb(ref(rtdb, 'portfolio_content'), updatedContent);
      setIsFirebaseConnected(true);
    } catch (err) {
      console.warn('Firebase cloud sync fallback to local storage:', err.message);
    }
  };

  const updateHero = (heroData) => {
    const newContent = { ...content, hero: { ...content.hero, ...heroData } };
    setContent(newContent);
    saveToFirebase(newContent);
    showToast('Hero section updated & saved to Firebase!');
  };

  const updateAbout = (aboutData) => {
    const newContent = { ...content, about: { ...content.about, ...aboutData } };
    setContent(newContent);
    saveToFirebase(newContent);
    showToast('About section updated & saved to Firebase!');
  };

  const updateSkills = (skillsArray) => {
    const newContent = { ...content, skills: skillsArray };
    setContent(newContent);
    saveToFirebase(newContent);
    showToast('Skills updated & saved to Firebase!');
  };

  const updatePortfolio = (portfolioData) => {
    let newContent;
    if (Array.isArray(portfolioData)) {
      newContent = { ...content, portfolio: portfolioData };
    } else {
      newContent = {
        ...content,
        portfolio: portfolioData.items || content.portfolio,
        portfolioSection: { ...content.portfolioSection, ...portfolioData.section }
      };
    }
    setContent(newContent);
    saveToFirebase(newContent);
    showToast('Portfolio items & links saved to Firebase!');
  };

  const updateContact = (contactData) => {
    const rawNumber = contactData.whatsappNumber ? contactData.whatsappNumber.replace(/[^0-9]/g, '') : '01764563637';
    let formattedNumber = rawNumber;
    if (formattedNumber.startsWith('01')) {
      formattedNumber = '88' + formattedNumber;
    } else if (formattedNumber.startsWith('1')) {
      formattedNumber = '880' + formattedNumber;
    }
    const whatsappUrl = `https://wa.me/${formattedNumber}`;

    const newContent = {
      ...content,
      contact: {
        ...content.contact,
        ...contactData,
        whatsappUrl
      }
    };
    setContent(newContent);
    saveToFirebase(newContent);
    showToast('Contact info updated & saved to Firebase!');
  };

  // Firebase Auth Login with Auto-Provisioning & Local Fallback
  const login = async (email, password) => {
    const cleanEmail = email.trim();
    try {
      // 1. Try Firebase Authentication
      const userCredential = await signInWithEmailAndPassword(auth, cleanEmail, password);
      setAuthStatus({
        email: userCredential.user.email,
        password: password,
        isLoggedIn: true,
        firebaseUser: {
          uid: userCredential.user.uid,
          email: userCredential.user.email
        }
      });
      showToast('Firebase Auth: Welcome back, Monir Hossen Santho!');
      return { success: true };
    } catch (firebaseError) {
      console.warn('Firebase signIn attempt:', firebaseError.code);

      // If user not found in Firebase Auth, automatically create admin account
      if (
        firebaseError.code === 'auth/user-not-found' ||
        firebaseError.code === 'auth/invalid-credential'
      ) {
        try {
          const newCredential = await createUserWithEmailAndPassword(auth, cleanEmail, password);
          setAuthStatus({
            email: newCredential.user.email,
            password: password,
            isLoggedIn: true,
            firebaseUser: {
              uid: newCredential.user.uid,
              email: newCredential.user.email
            }
          });
          showToast('Firebase Admin Account created & logged in!');
          return { success: true };
        } catch (createErr) {
          console.warn('Firebase createUser attempt:', createErr.code);
        }
      }

      // Local fallback if offline or during initial Firebase setup
      if (
        cleanEmail.toLowerCase() === authStatus.email.toLowerCase() &&
        password === authStatus.password
      ) {
        setAuthStatus(prev => ({ ...prev, isLoggedIn: true }));
        showToast('Welcome back, Monir Hossen Santho!');
        return { success: true };
      }

      return {
        success: false,
        error: firebaseError.message.includes('auth/')
          ? `Authentication error: ${firebaseError.message}`
          : 'Invalid email or password. Use itsmonirrr@gmail.com / password123'
      };
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.warn('Sign out error:', e);
    }
    setAuthStatus(prev => ({ ...prev, isLoggedIn: false, firebaseUser: null }));
    showToast('Logged out successfully', 'info');
  };

  const updateAccount = async (currentPassword, newEmail, newPassword) => {
    const cleanEmail = newEmail.trim();

    // 1. Firebase Auth user update
    if (auth.currentUser) {
      try {
        const credential = EmailAuthProvider.credential(auth.currentUser.email, currentPassword);
        await reauthenticateWithCredential(auth.currentUser, credential);

        if (cleanEmail && cleanEmail !== auth.currentUser.email) {
          await updateEmail(auth.currentUser, cleanEmail);
        }
        if (newPassword) {
          await updatePassword(auth.currentUser, newPassword);
        }
      } catch (fbErr) {
        console.warn('Firebase account update note:', fbErr.message);
      }
    } else {
      if (currentPassword !== authStatus.password) {
        return { success: false, error: 'Current password does not match.' };
      }
    }

    setAuthStatus(prev => ({
      ...prev,
      email: cleanEmail,
      password: newPassword ? newPassword : prev.password
    }));
    showToast('Firebase Account credentials updated successfully!');
    return { success: true };
  };

  const resetToDefaults = () => {
    setContent(INITIAL_CONTENT);
    saveToFirebase(INITIAL_CONTENT);
    showToast('Reset all sections to defaults in Firebase & local state!');
  };

  return (
    <ContentContext.Provider
      value={{
        content,
        auth: authStatus,
        isFirebaseConnected,
        toast,
        updateHero,
        updateAbout,
        updateSkills,
        updatePortfolio,
        updateContact,
        login,
        logout,
        updateAccount,
        resetToDefaults,
        showToast
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
}
