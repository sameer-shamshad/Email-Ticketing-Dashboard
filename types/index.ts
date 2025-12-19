export interface IEmail {
  _id?: string;
  name: string;
  email: string;
  message: string;
  subject: string;
  from: string;
  to: string;
  messageId?: string;
  status: 'sent' | 'failed';
  error?: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface GetEmailsParams {
  page?: number;
  limit?: number;
  status?: 'sent' | 'failed' | '';
  email?: string;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  limit: number;
}

export interface GetEmailsResponse {
  emails: IEmail[];
  pagination: PaginationInfo;
}

export interface User {
  id: string;
  email: string;
  username: string;
  profileUrl: string;
  role: 'admin' | 'user';
  createdAt: string;
  updatedAt: string;
}