import axios from "axios";

const API = "/api/products";

export const fetchProducts = async () => {
  const res = await axios.get(API);
  return res.data;
};

export const fetchProductById = async (id) => {
  const res = await axios.get(`${API}/${id}`);
  return res.data;
};
