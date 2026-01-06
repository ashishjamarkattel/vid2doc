import React from 'react';
import { Clock, ScrollText } from 'lucide-react';
import { SketchBox } from '../common';

const DocumentCard = ({ doc, onCardClick }) => {
  let colorClass = 'bg-gray-100';
  if (doc.type === 'Technical') colorClass = 'bg-blue-200';
  if (doc.type === 'Customer-Facing') colorClass = 'bg-pink-200';
  if (doc.type === 'Developer') colorClass = 'bg-purple-300';

  return (
    <SketchBox colorClass={colorClass} className="h-full" onClick={onCardClick} isButton={true}>
      <div className="flex flex-col justify-between h-full">
        <div>
          <div className={`text-sm font-bold border-2 border-black inline-block px-2 py-0.5 rounded-full mb-3 ${colorClass === 'bg-purple-300' ? 'text-white bg-purple-600' : 'text-black bg-white'}`}>
            {doc.type}
          </div>
          <h3 className="text-xl font-extrabold text-black mb-2">
            {doc.title}
          </h3>
        </div>
        
        <div className="border-t-2 border-black pt-3 mt-4 flex items-center justify-between text-sm">
          <div className="flex items-center text-gray-700">
            <Clock className="w-4 h-4 mr-1 text-black" />
            {doc.date}
          </div>
          <div className="space-x-2">
            <button 
              onClick={(e) => { e.stopPropagation(); onCardClick(); }}
              className="p-1 border-2 border-black rounded-lg bg-white hover:bg-yellow-300"
              title="View Document"
            >
              <ScrollText className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </SketchBox>
  );
};

export default DocumentCard;

