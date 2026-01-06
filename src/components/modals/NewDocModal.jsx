import React, { useState } from 'react';
import { X, UploadCloud, Loader, CheckCircle, ListOrdered, ScrollText, PlusCircle } from 'lucide-react';
import { SketchBox, StyledButton } from '../common';
import { mockGeneratedDocument } from '../../data/mockData';
import { getAccessToken } from '../../utils/getUserAcessToken';

const NewDocModal = ({ 
  isOpen, 
  onClose, 
  onDocumentGenerated 
}) => {
  const [generationStatus, setGenerationStatus] = useState('idle'); // 'idle', 'uploading', 'generating', 'complete'
  const [fileName, setFileName] = useState('');
  const [generatedDoc, setGeneratedDoc] = useState(null);


  if (!isOpen) return null;

  const handleFileUpload = async (file) => {
    setFileName(file.name);
    setGenerationStatus('uploading');

    const token = getAccessToken();

    const form = new FormData();
    form.append('file', file, file.name);

    try {
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await fetch('http://127.0.0.1:8000/documents/upload', {
        method: 'POST',
        headers,
        body: form,
      });

      if (!res.ok) {
        const text = await res.text().catch(() => '');
        console.error('Upload failed', res.status, text);
        alert('File upload failed. Check console for details.');
        setGenerationStatus('idle');
        return;
      }
      const generatedDoc = await res.json();
      // Optionally parse response
      let json = null;
      try { json = await res.json(); } catch (e) { /* ignore */ }

      // Move to generating state (server may trigger async processing)
      setGenerationStatus('generating');

      // If the server provides a job id or status we could poll it here.
      // For now, simulate generation delay and then mark complete.
      setTimeout(() => {
      // save document metadata
        setGeneratedDoc(generatedDoc);
        setGenerationStatus('complete');
      }, 3000);
    } catch (err) {
      console.error('Unexpected upload error', err);
      alert('Unexpected error during upload. See console.');
      setGenerationStatus('idle');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileUpload(e.target.files[0]);
    }
  };
  
  const handleReset = () => {
    setGenerationStatus('idle');
    setFileName('');
  };

  const handleViewDocument = () => {
    // Set the mock generated document and switch to the DocumentView page

    console.log("Mock Generated Document:", generatedDoc, fileName, "generatedDoc.fileName", generatedDoc.fileName)
    onDocumentGenerated({ 
      ...generatedDoc,
      fileName: fileName || generatedDoc.fileName
    });
    onClose();
  };
  
  // Content based on status
  let modalContent;
  let title;
  if (generationStatus === 'idle' || generationStatus === 'uploading') {
    title = "Start New Document Capture";
    modalContent = (
      <div className="text-center p-6 border-4 border-dashed border-black rounded-xl bg-gray-50"
           onDragOver={(e) => e.preventDefault()}
           onDrop={handleDrop}
      >
        {generationStatus === 'idle' ? (
          <>
            <UploadCloud className="w-12 h-12 text-black mx-auto mb-4" />
            <p className="text-lg font-bold mb-2">Drag & Drop Your Recording</p>
            <p className="text-sm text-gray-600 mb-4">
              Upload a screen recording (MP4, MOV) or a zip of sequential screenshots.
            </p>
            <input 
              type="file" 
              id="file-upload" 
              className="hidden" 
              onChange={handleFileChange}
              accept=".mp4,.mov,.zip,.png,.jpg"
            />
            <label 
              htmlFor="file-upload" 
              className="cursor-pointer font-bold text-red-500 hover:text-red-700 ml-1 border-b-2 border-red-500 transition duration-150"
            >
              or click here to browse files
            </label>
          </>
        ) : (
          <>
            <Loader className="w-12 h-12 text-red-500 mx-auto mb-4 animate-spin" />
            <p className="text-lg font-bold mb-2">
              {generationStatus === 'uploading' ? 'Uploading...' : 'Analyzing & Generating...'}
            </p>
          </>
        )}
      </div>
    );
  } else if (generationStatus === 'generating') {
    title = "Documentation Generating...";
    modalContent = (
      <div className="text-center p-10 bg-blue-100 rounded-xl border-4 border-black animate-pulse">
        <Loader className="w-16 h-16 text-blue-600 mx-auto mb-4 animate-spin" />
        <h3 className="text-2xl font-extrabold text-blue-800">
          AI is writing your documentation...
        </h3>
        <p className="text-md text-blue-600 mt-2">
          (This takes a few seconds to identify all key steps.)
        </p>
      </div>
    );
  } else if (generationStatus === 'complete') {
    title = "Documentation Ready: Success!";
    modalContent = (
      <div className="space-y-6">
        <div className="text-center">
          <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-2 border-4 border-green-600 rounded-full p-1 bg-white" />
          <h3 className="text-3xl font-extrabold text-black">
            {generatedDoc.title}
          </h3>
          <p className="text-gray-600 text-sm">
            *Successfully generated from `{fileName || generatedDoc.fileName}`*
          </p>
        </div>
        <div className="border-t-4 border-black pt-4">
          <h4 className="text-xl font-bold mb-4 flex items-center">
            <ListOrdered className="w-5 h-5 mr-2 text-red-500" />
            Summary of Extracted Steps ({generatedDoc.steps.length} Total)
          </h4>
          
          {/* Simplified summary for the modal */}
          <SketchBox colorClass="bg-pink-100" className="!cursor-default p-4">
            <ul className='list-disc list-inside space-y-1 text-sm text-gray-800'>
              {generatedDoc.steps.map((step, index) => (
                <li key={index} className='font-semibold'>{step.action}</li>
              ))}
            </ul>
          </SketchBox>
        </div>
        <div className="flex justify-center space-x-4 pt-4 border-t-4 border-black pt-6">
          <StyledButton 
            onClick={handleViewDocument} 
            primary={true}
            icon={ScrollText}
          >
            View Document
          </StyledButton>
          <StyledButton onClick={handleReset} primary={false} icon={PlusCircle}>
            Start New Capture
          </StyledButton>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[100] p-4"
      onClick={() => { if (generationStatus !== 'generating') onClose(); }}
    >
      <div 
        className="bg-white rounded-xl shadow-2xl p-8 max-w-2xl w-full relative transform transition-all duration-300 scale-100 border-4 border-black"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          className="absolute top-3 right-3 text-black hover:text-red-500 border-2 border-black rounded-full p-1 bg-yellow-300 disabled:opacity-50"
          onClick={onClose}
          disabled={generationStatus === 'generating'}
        >
          <X className="w-5 h-5" />
        </button>
        
        <div className="text-center">
          <h3 className="text-2xl font-bold text-black mb-6 border-b-2 border-black pb-2">
            {title}
          </h3>
          
          {modalContent}
          
          {/* Displaying file name during upload/generation if not complete */}
          {(generationStatus !== 'complete' && fileName) && (
            <p className="mt-4 text-sm text-gray-500">
              <span className="font-semibold">Processing file:</span> {fileName}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewDocModal;

