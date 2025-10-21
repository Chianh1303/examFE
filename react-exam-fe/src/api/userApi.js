import axios from "axios";

const API_URL = "http://localhost:5000/users";

export const getUsers = (params = {}) => axios.get(API_URL, { params });
export const getUserById = (id) => axios.get(`${API_URL}/${id}`);
export const deleteUser = (id) => axios.delete(`${API_URL}/${id}`);
export const updateUser = (id, data) => axios.put(`${API_URL}/${id}`, data);
