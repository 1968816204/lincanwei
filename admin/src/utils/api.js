import request from './request';

// 管理员登录
export const adminLogin = (data) => request.post('/api/admin/login', data);

// 商品分类
export const getCategoryList = () => request.get('/api/product-category/list');
export const createCategory = (data) => request.post('/api/product-category/create', data);
export const updateCategory = (id, data) => request.put(`/api/product-category/update/${id}`, data);
export const deleteCategory = (id) => request.delete(`/api/product-category/delete/${id}`);

// 商品
export const getProductList = (params) => request.get('/api/product/list', { params });
export const createProduct = (data) => request.post('/api/product/create', data);
export const updateProduct = (id, data) => request.put(`/api/product/update/${id}`, data);
export const deleteProduct = (id) => request.delete(`/api/product/delete/${id}`);
export const toggleProductStatus = (id) => request.put(`/api/product/toggle-status/${id}`);
