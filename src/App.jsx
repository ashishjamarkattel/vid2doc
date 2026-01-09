import React, { useState, useCallback, useEffect } from 'react';
import LandingPageContent from './components/landing/LandingPageContent';
import Dashboard from './components/dashboard/Dashboard';
import DocumentView from './components/document/DocumentView';
import SignupModal from './components/modals/SignupModal';
import LoginModal from './components/modals/LoginModal';
import NewDocModal from './components/modals/NewDocModal';
import { mockDocuments, mockGeneratedDocument } from './data/mockData';
import { useDocuments } from "./hooks/useDocuments";
import { globalStyles } from './styles/constants';
import { supabase } from './lib/supabaseClient';
import { useDocument } from './hooks/useDocument';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOn] = useState(false); 
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isNewDocModalOpen, setIsNewDocModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [currentPage, setCurrentPage] = useState('landing');
  const [currentDocument, setCurrentDocument] = useState(null);
  const { documents, loading } = useDocuments();
  const { document, error } = useDocument(currentDocument?.id);


  console.log("Current Document from hook:", document, error);
  // ---------------------------
  //  AUTH: SESSION RESTORE
  // ---------------------------
  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (data?.session) {
          setIsLoggedIn(true);
          setCurrentPage('dashboard');
        }
      } catch (err) {
        console.warn('Failed to get supabase session', err);
        setIsLoggedIn(false);
        setCurrentPage('landing');
      }
    };

    checkSession();

    // ---------------------------
    // SESSION LISTENER
    // ---------------------------
    let listener;
    try {
      const { data } = supabase.auth.onAuthStateChange((event, session) => {
        if (session) {
          setIsLoggedIn(true);
          setCurrentPage('dashboard');
        } else {
          setIsLoggedIn(false);
          setCurrentPage('landing');
        }
      });
      listener = data;
    } catch (err) {
      console.warn('Failed to attach supabase auth listener', err);
    }

    return () => {
      if (listener?.subscription) {
        listener.subscription.unsubscribe();
      }
    };
  }, []);

  // ---------------------------
  // GOOGLE LOGIN
  // ---------------------------
  const handleGoogleLogin = useCallback(async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: window.location.origin
        }
      });

      if (error) {
        console.error("Google Login Error:", error);
        alert("Failed to sign in with Google");
      }
    } catch (err) {
      console.error("Unexpected Google Login Error:", err);
    }
  }, []);

  // ---------------------------
  // EMAIL LOGIN SUCCESS
  // (LOGIN MODAL CALLS THIS DIRECTLY)
  // ---------------------------
  const handleLoginSuccess = useCallback(() => {
    setIsLoggedIn(true);
    setIsModalOn(false);
    setIsLoginModalOpen(false);
    setCurrentPage('dashboard');
  }, []);

  // ---------------------------
  // LOGOUT HANDLER
  // ---------------------------
  const handleLogout = useCallback(async () => {
    await supabase.auth.signOut();
    setIsLoggedIn(false);
    setIsMenuOpen(false);
    setCurrentPage('landing');
  }, []);

  // ---------------------------
  // NEW DOC
  // ---------------------------
  const openNewDoc = useCallback(() => {
    setIsNewDocModalOpen(true);
  }, []);

  // ---------------------------
  // ROUTING HELPERS
  // ---------------------------
  const goToDashboard = useCallback(() => {
    setCurrentPage('dashboard');
    setCurrentDocument(null);
  }, []);

  const handleDocumentClick = useCallback((doc) => {
    console.log("Document clicked:", doc);
    setCurrentDocument(doc);
    setCurrentPage('documentView');
  }, []);

  const handleDocumentGenerated = useCallback((doc) => {
    setCurrentDocument(doc);
    setCurrentPage('documentView');
  }, []);

  const handleLogoClick = useCallback(() => {
    if (currentPage === 'dashboard') {
      goToDashboard();
    } else {
      setCurrentPage('landing');
    }
  }, [currentPage, goToDashboard]);

  // ---------------------------
  // PAGE RENDER LOGIC
  // ---------------------------
  const renderContent = () => {
    if (currentPage === 'documentView' && currentDocument) {
      return (
        <DocumentView 
          doc={document} 
          onBack={goToDashboard}
          currentPage={currentPage}
          onLogout={handleLogout}
          isLoggedIn={isLoggedIn}
          onNewDoc={openNewDoc}
          onSignupClick={() => setIsModalOn(true)}
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
          onLogoClick={handleLogoClick}
        />
      );
    }
    
    console.log(isLoggedIn, currentPage)
    if (currentPage === 'dashboard'){
      return (
        <Dashboard 
          currentPage={currentPage}
          onLogout={handleLogout}
          isLoggedIn={isLoggedIn}
          onNewDoc={openNewDoc}
          documents={documents.documents || []}
          onDocumentClick={handleDocumentClick}
          onSignupClick={() => setIsModalOn(true)}
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
          onLogoClick={handleLogoClick}
        />
      );
    }
    
    return (
      <LandingPageContent 
        currentPage={currentPage}
        onLogout={handleLogout}
        isLoggedIn={isLoggedIn}
        onSignupClick={() => setIsLoginModalOpen(true)}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        onLogoClick={handleLogoClick}
      />
    );
  };

  // ---------------------------
  // MAIN RENDER
  // ---------------------------
  return (
    <div className="font-mono" style={globalStyles}>
      {renderContent()}
      
      <SignupModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOn(false)}
        onLoginClick={() => {
          setIsModalOn(false);
          setIsLoginModalOpen(true);
        }}
        onSignupSuccess={handleLoginSuccess}
      />

      <LoginModal 
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSignupClick={() => {
          setIsLoginModalOpen(false);
          setIsModalOn(true);
        }}
        onLoginSuccess={handleLoginSuccess}
        onGoogleLogin={handleGoogleLogin}
      />

      <NewDocModal 
        isOpen={isNewDocModalOpen}
        onClose={() => setIsNewDocModalOpen(false)}
        onDocumentGenerated={handleDocumentGenerated}
      />
    </div>
  );
};

export default App;
