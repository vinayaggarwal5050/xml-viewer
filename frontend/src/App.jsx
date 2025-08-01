// === frontend/src/App.jsx ===
import React, { useState } from 'react';
import axios from 'axios';
import InvoiceCard from './components/InvoiceCard';
import SectionTabs from './components/SectionTabs';

function App() {
  const [sections, setSections] = useState({});
  const [selected, setSelected] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append('xmlfile', file);
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:4000/upload', formData);
      setSections(res.data.sections);
      setSelected(Object.keys(res.data.sections)[0]);
    } catch (err) {
      alert('Upload failed or invalid XML');
    }
    setLoading(false);
  };

  const selectedData = sections[selected];
  const items = Array.isArray(selectedData) ? selectedData : [selectedData];

  return (
    <div className="p-6 max-w-6xl mx-auto font-sans">
      <h1 className="text-2xl font-bold mb-4">XML Invoice Viewer</h1>
      <input type="file" accept=".xml" onChange={handleFileUpload} className="mb-4" />
      {loading && <p>Parsing XML…</p>}
      {Object.keys(sections).length > 0 && (
        <>
          <SectionTabs sections={sections} selected={selected} setSelected={setSelected} />
          <div className="mt-4 space-y-4">
            {items.map((item, idx) => (
              <InvoiceCard key={idx} data={item} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
export default App;