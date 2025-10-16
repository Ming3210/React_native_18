import axiosInstance from '@/utils/axiosInstance';

export const getAllProducts = async () => {
  const response = await axiosInstance.get(
    '/products/search-paging?currentPage=1&pageSize=100'
  );
  return response.data;
};

export const getProductById = async (id: number) => {
  const response = await axiosInstance.get(`/products/${id}`);
  return response.data;
};
