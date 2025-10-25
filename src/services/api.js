import axios from "axios";
const API_URL = "http://localhost:5000";

export const getProducts = () => axios.get(`${API_URL}/products`);
export const addProduct = (data) => axios.post(`${API_URL}/products`, data);
export const deleteProduct = (id) => axios.delete(`${API_URL}/products/${id}`);
export const updateProduct = (id, data) => axios.put(`${API_URL}/products/${id}`, data);

export const getOrders = () => axios.get(`${API_URL}/orders`);
export const getUsers = () => axios.get(`${API_URL}/users`);
