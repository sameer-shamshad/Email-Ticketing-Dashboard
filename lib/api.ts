import { GetEmailsParams, GetEmailsResponse } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getEmails(params: GetEmailsParams = {}): Promise<GetEmailsResponse> {
  const { page = 1, limit = 50, status = '', email = '' } = params;
  
  const queryParams = new URLSearchParams();
  queryParams.append('page', page.toString());
  queryParams.append('limit', limit.toString());
  
  if (status) {
    queryParams.append('status', status);
  }
  
  if (email) {
    queryParams.append('email', email);
  }
  
  const response = await fetch(`${API_BASE_URL}/api/email?${queryParams.toString()}`);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch emails: ${response.statusText}`);
  }
  
  return response.json();
}

