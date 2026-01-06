import React from 'react';
import { ChevronLeft, ListOrdered, FileText, MousePointerClick, Image, UploadCloud, Lightbulb, CheckCircle, Keyboard } from 'lucide-react';
import Header from '../layout/Header';
import { SketchBox, StyledButton } from '../common';
import { globalStyles } from '../../styles/constants';

const DocumentView = ({
  doc,
  onBack,
  currentPage,
  onLogout,
  isLoggedIn,
  onNewDoc,
  onSignupClick,
  isMenuOpen,
  setIsMenuOpen,
  onLogoClick
}) => {
  if (!doc) return <div className="p-10 text-center">Document not found.</div>;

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
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <button
          onClick={onBack}
          className="flex items-center text-lg font-bold text-red-500 hover:text-red-700 mb-6 transition"
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Back to Dashboard
        </button>
        <SketchBox colorClass="bg-white" className="p-8">
          <div className="border-b-4 border-black pb-4 mb-6">
            <div className={`text-md font-bold border-2 border-black inline-block px-3 py-1 rounded-full mb-3 text-white ${doc.type === 'Developer' ? 'bg-purple-600' : 'bg-red-500'}`}>
              {doc.type} Guide
            </div>
            <h1 className="text-4xl font-extrabold text-black mb-2">{doc.title}</h1>
            <p className="text-gray-600 text-sm italic">
              Generated from recording: {doc.fileName}
            </p>
          </div>
          <h2 className="text-2xl font-extrabold text-black mb-6 flex items-center">
            <ListOrdered className="w-6 h-6 mr-2 text-red-500" />
            Step-by-Step Walkthrough
          </h2>
          {console.log("Document Steps:", doc.steps)}

          <div className="space-y-12 max-w-4xl mx-auto">
            {doc.steps?.map((step, index) => (
              <div
                key={index}
                className="relative pl-12 pb-12 last:pb-0"
              >
                {/* Big red step number */}
                <div className="absolute left-0 top-1 flex items-center justify-center w-10 h-10 bg-red-600 text-white rounded-full font-bold text-lg shadow-md">
                  {index + 1}
                </div>

                <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
                  {/* Action Title */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                    {step.action}

                    {/* Smart little icon */}
                    {step.action?.toLowerCase().includes("click") && (
                      <MousePointerClick className="w-6 h-6 text-green-600" />
                    )}
                    {(step.action?.toLowerCase().includes("enter") ||
                      step.action?.toLowerCase().includes("type")) && (
                        <Keyboard className="w-6 h-6 text-blue-600" />
                      )}
                  </h3>

                  {/* Details / Description */}
                  {step.details && (
                    <p className="text-lg text-gray-700 leading-relaxed mb-4">
                      {step.details}
                    </p>
                  )}

                  {/* Optional Tip */}
                  {step.tip && step.tip.trim() && (
                    <div className="bg-amber-50 border-l-4 border-amber-500 px-5 py-3 rounded-r-lg text-amber-900 font-medium flex items-start gap-2">
                      <Lightbulb className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span>Tip: {step.tip}</span>
                    </div>
                  )}

                  {/* Image — ONLY if it exists */}
                  {step.image && (
                    <div className="mt-6 -mx-8">
                      <img
                        src={step.image}
                        alt={`Step ${index + 1}: ${step.action}`}
                        className="w-full rounded-b-xl border-t-4 border-black"
                        onError={(e) => {
                          e.target.style.display = 'none'; // hide broken images too
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Nice completion message */}
            <div className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <p className="text-2xl font-bold text-gray-800">
                All steps completed!
              </p>
            </div>
          </div>
          <div className="mt-10 flex justify-center">
            <StyledButton onClick={() => console.log('Simulating Export')} primary={false} icon={UploadCloud}>
              Export & Publish
            </StyledButton>
          </div>
        </SketchBox>
      </main>
    </div>
  );
};

export default DocumentView;

