// API Response helper
export const sendSuccess = (data: any, message: string = 'Success', statusCode: number = 200) => {
  return {
    success: true,
    message,
    data,
    statusCode,
  };
};

export const sendError = (message: string, statusCode: number = 400, error?: any) => {
  return {
    success: false,
    message,
    error,
    statusCode,
  };
};

// Pagination helper
export const calculatePagination = (page: number, limit: number) => {
  const pageNum = Math.max(1, page);
  const limitNum = Math.min(100, Math.max(1, limit));
  const skip = (pageNum - 1) * limitNum;

  return { page: pageNum, limit: limitNum, skip };
};

// Slug helper
export const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};
