// === frontend/src/components/SectionTabs.jsx ===
import React from 'react';

export default function SectionTabs({ sections, selected, setSelected }) {
  return (
    <div className="flex space-x-4 border-b pb-2 mb-4">
      {Object.keys(sections).map((key) => (
        <button
          key={key}
          onClick={() => setSelected(key)}
          className={`px-3 py-1 rounded-md ${selected === key ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          {key}
        </button>
      ))}
    </div>
  );
}
