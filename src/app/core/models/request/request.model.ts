export interface Request {
  _id: string;
  content: string;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  result?: string;
  createdAt: string;
  updatedAt: string;
}
