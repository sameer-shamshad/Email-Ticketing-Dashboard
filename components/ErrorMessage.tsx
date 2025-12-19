import { memo } from 'react';

interface ErrorMessageProps {
  error: string;
  onRetry: () => void;
}

export const ErrorMessage = memo(function ErrorMessage({ error, onRetry }: ErrorMessageProps) {
  return (
    <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-4 py-3 rounded-lg mb-6">
      <p className="font-medium">Error: {error}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-2 text-sm underline hover:no-underline"
      >
        Try again
      </button>
    </div>
  );
});

