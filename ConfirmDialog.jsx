import React from 'react';

export default function ConfirmDialog({ title, message, onConfirm, onCancel }){
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/30">
      <div className="bg-white p-6 rounded shadow max-w-md w-full">
        <h3 className="font-bold text-lg mb-2">{title}</h3>
        <p className="mb-4">{message}</p>
        <div className="flex justify-end gap-3">
          <button className="px-3 py-1 border rounded" onClick={onCancel}>Cancel</button>
          <button className="px-3 py-1 rounded bg-blue-600 text-white" onClick={onConfirm}>Confirm</button>
        </div>
      </div>
    </div>
  );
}
