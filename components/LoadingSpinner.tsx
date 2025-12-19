import { memo } from 'react';

export const LoadingSpinner = memo(function LoadingSpinner() {
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm p-12 text-center">
      <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-zinc-900 dark:border-zinc-50"></div>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">Loading emails...</p>
    </div>
  );
});

