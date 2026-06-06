import axios from "axios";

const BASE_URL = "http://localhost:5000/api";

export const searchProducts = async (query) => {
  const res = await axios.get(`${BASE_URL}/search`, { params: { q: query } });
  return res.data;
};

export const getProductById = async (id) => {
  const res = await axios.get(`${BASE_URL}/products/${id}`);
  return res.data;
};

export const getRecentSearches = async () => {
  const res = await axios.get(`${BASE_URL}/recent`);
  return res.data;
};