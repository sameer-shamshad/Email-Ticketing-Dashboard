import axios from '@/lib/axios';
import { GetEmailsParams, GetEmailsResponse } from '@/types';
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
 
  const response = await axios.get(`/api/email?${queryParams.toString()}`);
  
  if (response.status !== 200) {
    throw new Error(`Failed to fetch emails: ${response.status}`);
  }
  
  return response.data;
}

