import request from './request';

// 商品分类
export const getCategoryList = () => request.get('/api/product-category/list');

// 商品
export const getProductList = (params) => request.get('/api/product/list', { params });
export const getProductDetail = (id) => request.get(`/api/product/detail/${id}`);
export const createProduct = (data) => request.post('/api/product/create', data);
export const updateProduct = (id, data) => request.put(`/api/product/update/${id}`, data);
export const deleteProduct = (id) => request.delete(`/api/product/delete/${id}`);

// SKU
export const getSkuList = (productId) => request.get('/api/product-sku/list', { params: { productId } });
export const createSku = (data) => request.post('/api/product-sku/create', data);
export const updateSku = (id, data) => request.put(`/api/product-sku/update/${id}`, data);
export const deleteSku = (id) => request.delete(`/api/product-sku/delete/${id}`);

// 图片
export const getImageList = (productId) => request.get('/api/product-image/list', { params: { productId } });
export const createImage = (data) => request.post('/api/product-image/create', data);
export const deleteImage = (id) => request.delete(`/api/product-image/delete/${id}`);

// 收藏
export const toggleFavorite = (data) => request.post('/api/product-favorite/toggle', data);
