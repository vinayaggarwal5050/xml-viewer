// === frontend/src/components/InvoiceCard.jsx ===
import React from 'react';

export default function InvoiceCard({ data }) {
  return (
    <div className="border rounded-md p-4 shadow-sm bg-gray-50">
      {Object.entries(data).map(([key, value], idx) => (
        <p key={idx} className="text-sm">
          <strong>{key}:</strong> {typeof value === 'object' ? JSON.stringify(value) : value}
        </p>
      ))}
    </div>
  );
}
