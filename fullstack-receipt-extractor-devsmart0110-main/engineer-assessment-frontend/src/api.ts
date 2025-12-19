import axios from 'axios';
import { ReceiptExtraction } from './types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const extractReceiptDetails = async (file: File): Promise<ReceiptExtraction> => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await axios.post<ReceiptExtraction>(
    `${API_BASE_URL}/extract-receipt-details`,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );

  return response.data;
};

