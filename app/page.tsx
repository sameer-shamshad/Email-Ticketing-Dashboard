'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { getEmails } from '@/lib/api';
import { IEmail } from '@/types';
import { FiltersBar } from '@/components/FiltersBar';
import { EmailTable } from '@/components/EmailTable';
import { Pagination } from '@/components/Pagination';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { ErrorMessage } from '@/components/ErrorMessage';

export default function Dashboard() {
  const [emails, setEmails] = useState<IEmail[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  
  // Filter states
  const [statusFilter, setStatusFilter] = useState<'sent' | 'failed' | ''>('');
  const [emailFilter, setEmailFilter] = useState('');
  
  // Search state (client-side)
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch emails from API
  const fetchEmails = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getEmails({
        page,
        limit,
        status: statusFilter,
        email: emailFilter,
      });
      setEmails(response.emails);
      setTotalPages(response.pagination.totalPages);
      setTotal(response.pagination.totalCount);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch emails');
    } finally {
      setLoading(false);
    }
  }, [page, limit, statusFilter, emailFilter]);

  useEffect(() => {
    fetchEmails();
  }, [fetchEmails]);

  // Client-side search filtering
  const filteredEmails = useMemo(() => {
    if (!searchQuery.trim()) {
      return emails;
    }
    
    const query = searchQuery.toLowerCase();
    return emails.filter((email) => {
      return (
        email.name.toLowerCase().includes(query) ||
        email.email.toLowerCase().includes(query) ||
        email.subject.toLowerCase().includes(query) ||
        email.from.toLowerCase().includes(query) ||
        email.to.toLowerCase().includes(query) ||
        email.message.toLowerCase().includes(query)
      );
    });
  }, [emails, searchQuery]);

  // Handle filter changes (reset to page 1)
  const handleStatusFilterChange = useCallback((value: 'sent' | 'failed' | '') => {
    setStatusFilter(value);
    setPage(1);
  }, []);

  const handleEmailFilterChange = useCallback((value: string) => {
    setEmailFilter(value);
    setPage(1);
  }, []);

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-black dark:text-zinc-50 mb-2">
            Ticketing Dashboard
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            Manage and monitor email tickets
          </p>
        </div>

        <FiltersBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusFilterChange={handleStatusFilterChange}
          emailFilter={emailFilter}
          onEmailFilterChange={handleEmailFilterChange}
        />

        {error && <ErrorMessage error={error} onRetry={fetchEmails} /> }

        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            <EmailTable emails={filteredEmails} searchQuery={searchQuery} />
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              totalCount={total}
              filteredCount={filteredEmails.length}
              hasSearchQuery={!!searchQuery}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </div>
  );
}
