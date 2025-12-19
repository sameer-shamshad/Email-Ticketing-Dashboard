import { memo } from 'react';
import { IEmail } from '@/types';

interface EmailTableRowProps {
  email: IEmail;
}

const formatDate = (date: Date | string) => {
  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const getStatusBadgeClass = (status: 'sent' | 'failed') => {
  return status === 'sent'
    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
};

export const EmailTableRow = memo(function EmailTableRow({ email }: EmailTableRowProps) {
  return (
    <tr className="hover:bg-zinc-50 dark:hover:bg-zinc-800">
      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900 dark:text-zinc-50">
        {email.name}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900 dark:text-zinc-50">
        {email.email}
      </td>
      <td className="px-6 py-4 text-sm text-zinc-900 dark:text-zinc-50 max-w-xs truncate">
        {email.subject}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900 dark:text-zinc-50">
        {email.from}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-900 dark:text-zinc-50">
        {email.to}
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeClass(email.status)}`}>
          {email.status}
        </span>
        {email.error && (
          <span className="ml-2 text-xs text-red-600 dark:text-red-400" title={email.error}>
            ⚠️
          </span>
        )}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500 dark:text-zinc-400">
        {formatDate(email.createdAt)}
      </td>
    </tr>
  );
});

