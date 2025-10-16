import axiosInstance from '@/utils/axiosInstance';

export const addToCartApi = async ({
  productId,
  quantity,
}: {
  productId: number;
  quantity: number;
}) => {
  const response = await axiosInstance.post('/carts/add', {
    productId,
    quantity,
  });
  return response.data;
};

export const getCart = async () => {
  const response = await axiosInstance.get('/carts');
  return response.data;
};

export const updateCartApi = async ({
  productId,
  quantity,
}: {
  productId: number;
  quantity: number;
}) => {
  const response = await axiosInstance.put('/carts', { productId, quantity });
  return response.data;
};

export const deleteCartApi = async (id: number) => {
  const response = await axiosInstance.delete(`/carts/items/${id}`);
  return response.data;
};
