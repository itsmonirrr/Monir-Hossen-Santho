import React, { createContext, useContext, useState, useEffect } from 'react';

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
  isLoggedIn: false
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

  const [auth, setAuth] = useState(() => {
    try {
      const savedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
      return savedAuth ? JSON.parse(savedAuth) : INITIAL_AUTH;
    } catch (e) {
      return INITIAL_AUTH;
    }
  });

  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch (e) {
      console.warn('Failed to save content to localStorage:', e);
    }
  }, [content]);

  useEffect(() => {
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
    } catch (e) {
      console.warn('Failed to save auth to localStorage:', e);
    }
  }, [auth]);

  const updateHero = (heroData) => {
    setContent(prev => ({ ...prev, hero: { ...prev.hero, ...heroData } }));
    showToast('Hero section updated successfully!');
  };

  const updateAbout = (aboutData) => {
    setContent(prev => ({ ...prev, about: { ...prev.about, ...aboutData } }));
    showToast('About section updated successfully!');
  };

  const updateSkills = (skillsArray) => {
    setContent(prev => ({ ...prev, skills: skillsArray }));
    showToast('Skills updated successfully!');
  };

  const updatePortfolio = (portfolioData) => {
    if (Array.isArray(portfolioData)) {
      setContent(prev => ({ ...prev, portfolio: portfolioData }));
    } else {
      setContent(prev => ({
        ...prev,
        portfolio: portfolioData.items || prev.portfolio,
        portfolioSection: { ...prev.portfolioSection, ...portfolioData.section }
      }));
    }
    showToast('Portfolio items & links updated successfully!');
  };

  const updateContact = (contactData) => {
    const rawNumber = contactData.whatsappNumber ? contactData.whatsappNumber.replace(/[^0-9]/g, '') : '01764563637';
    // Format wa.me link properly (if starting with 01, prefix 880)
    let formattedNumber = rawNumber;
    if (formattedNumber.startsWith('01')) {
      formattedNumber = '88' + formattedNumber;
    } else if (formattedNumber.startsWith('1')) {
      formattedNumber = '880' + formattedNumber;
    }
    const whatsappUrl = `https://wa.me/${formattedNumber}`;

    setContent(prev => ({
      ...prev,
      contact: {
        ...prev.contact,
        ...contactData,
        whatsappUrl
      }
    }));
    showToast('Contact info updated successfully!');
  };

  const login = (email, password) => {
    if (email.trim().toLowerCase() === auth.email.toLowerCase() && password === auth.password) {
      setAuth(prev => ({ ...prev, isLoggedIn: true }));
      showToast('Welcome back, Monir Hossen Santho!');
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password. Use itsmonirrr@gmail.com / password123' };
  };

  const logout = () => {
    setAuth(prev => ({ ...prev, isLoggedIn: false }));
    showToast('Logged out successfully', 'info');
  };

  const updateAccount = (currentPassword, newEmail, newPassword) => {
    if (currentPassword !== auth.password) {
      return { success: false, error: 'Current password does not match.' };
    }
    setAuth(prev => ({
      ...prev,
      email: newEmail.trim(),
      password: newPassword ? newPassword : prev.password
    }));
    showToast('Account credentials updated successfully!');
    return { success: true };
  };

  const resetToDefaults = () => {
    setContent(INITIAL_CONTENT);
    showToast('Reset all sections to defaults!');
  };

  return (
    <ContentContext.Provider
      value={{
        content,
        auth,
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
