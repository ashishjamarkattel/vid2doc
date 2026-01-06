import React from 'react';
import { PlusCircle, Zap } from 'lucide-react';
import { StyledButton, SketchBox, TitleAccent } from '../common';
import DocumentCard from './DocumentCard';

const DashboardContent = ({ user, documents, onNewDoc, onDocumentClick }) => (
  <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
    <h1 className="text-4xl font-extrabold text-black mb-6">
      Welcome Back, <TitleAccent>{user?.full_name || "Creator"}</TitleAccent>!
    </h1>
    <p className="text-xl text-black mb-10 max-w-2xl">
      Quickly access your recent documentation projects or start a new capture session.
    </p>
    {/* Quick Actions / Create New */}
    <div className="mb-12">
      <StyledButton onClick={onNewDoc} primary={true} icon={PlusCircle}>
        Start New Document Capture Session
      </StyledButton>
    </div>
    {/* Older Creations List */}
    <h2 className="text-3xl font-extrabold text-black mb-8 border-b-4 border-black pb-2">
      Your Recent Creations
    </h2>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {documents.map(doc => (
        <DocumentCard key={doc.id} doc={doc} onCardClick={() => onDocumentClick(doc)} />
      ))}
      {/* Placeholder for future doc */}
      <SketchBox 
        onClick={onNewDoc} 
        colorClass="bg-gray-100 border-dashed border-4 flex items-center justify-center p-10 text-center" 
        className="h-full opacity-60 hover:opacity-100"
        isButton={true}
      >
        <div className="text-lg font-semibold text-black/70">
          <Zap className="w-8 h-8 mx-auto mb-2 text-black/70" />
          Capture your next amazing doc!
        </div>
      </SketchBox>
    </div>
  </main>
);

export default DashboardContent;

