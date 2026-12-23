'use client';
import { useEffect, useState } from 'react';

export function CopyQuestion({ text }: { text: string }) {
  const [message, setMessage] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        className="rounded-md bg-forest-800 px-3 py-2 font-semibold text-white hover:bg-forest-950"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setMessage('Copied.');
          } catch {
            setMessage('Select the question above and copy it manually.');
          }
        }}
      >
        Copy question
      </button>
      <span role="status">{message}</span>
    </div>
  );
}
