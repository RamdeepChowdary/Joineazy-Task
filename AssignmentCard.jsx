import React, { useState } from 'react';
import ConfirmDialog from './ConfirmDialog';

export default function AssignmentCard({ assignment, user, onMarkSubmitted, forAdmin=false }){
  const [confirmOpen, setConfirmOpen] = useState(false);

  const submitted = assignment.submissions?.[user.name] === true;

  return (
    <div className="bg-white rounded shadow p-4">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold">{assignment.title}</h3>
          <p className="text-sm text-slate-600">{assignment.description}</p>
          <div className="text-xs text-slate-500 mt-1">Due: {assignment.due}</div>
        </div>
        <div className="text-right">
          <div className="text-sm">{forAdmin ? `Created by: ${assignment.creator}` : ''}</div>
          <div className="mt-2">
            {!forAdmin && (
              <button
                className={`px-3 py-1 rounded ${submitted ? 'bg-green-500 text-white' : 'bg-blue-600 text-white'}`}
                onClick={() => setConfirmOpen(true)}
                disabled={submitted}
              >
                {submitted ? "Submitted" : "Mark Submitted"}
              </button>
            )}
            {forAdmin && <a className="text-xs block mt-2 text-blue-600" href={assignment.driveLink || '#'} target="_blank" rel="noreferrer">Drive Link</a>}
          </div>
        </div>
      </div>

      {confirmOpen && (
        <ConfirmDialog
          title="Confirm submission"
          message="Are you sure you have uploaded your assignment to the provided Drive link? This will mark it as submitted."
          onCancel={() => setConfirmOpen(false)}
          onConfirm={() => { setConfirmOpen(false); onMarkSubmitted(assignment.id); }}
        />
      )}
    </div>
  );
}
