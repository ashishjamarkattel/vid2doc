import React from 'react';
import Header from '../layout/Header';
import DashboardContent from './DashboardContent';
import { globalStyles } from '../../styles/constants';
import useUser from "../../hooks/useUser";

const Dashboard = ({ 
  currentPage, 
  onLogout, 
  isLoggedIn, 
  onNewDoc, 
  documents, 
  onDocumentClick,
  onSignupClick,
  isMenuOpen,
  setIsMenuOpen,
  onLogoClick
}) => {
  const { user, loading } = useUser();

  if (loading) return <div className="p-10 text-xl">Loading...</div>;
  return (  
  <div className="min-h-screen" style={globalStyles}>
    <Header 
      onLogout={onLogout} 
      currentPage={currentPage} 
      isLoggedIn={isLoggedIn}
      onNewDoc={onNewDoc}
      onSignupClick={onSignupClick}
      isMenuOpen={isMenuOpen}
      setIsMenuOpen={setIsMenuOpen}
      onLogoClick={onLogoClick}
    />
    <DashboardContent 
      user={user}
      documents={documents} 
      onNewDoc={onNewDoc} 
      onDocumentClick={onDocumentClick}
    />
  </div>
)};

export default Dashboard;

