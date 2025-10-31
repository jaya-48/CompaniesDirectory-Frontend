
import axios from "axios";

const API_BASE = "http://localhost:8082"; // change if your backend runs elsewhere

// Create axios instance
const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor: convert backend error body (plain string) into Error.message
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If backend returned a response, extract its body (string or object)
    if (error.response && error.response.data) {
      // If server returned JSON object, try to extract a useful message
      const data = error.response.data;
      const msg =
        typeof data === "string"
          ? data
          : data.message || data.error || JSON.stringify(data);
      return Promise.reject(new Error(msg));
    }
    // Fallback
    return Promise.reject(new Error("Network error or server unreachable"));
  }
);

// API functions (path-parameter endpoints)
export const getAllCompanies = async () => {
  const res = await api.get("/All");
  return res.data;
};

export const registerCompany = async (company) => {
  const res = await api.post("/Register", company);
  return res.data;
};

export const getCompanyByName = async (name) => {
  const res = await api.get(`/Getbyname/${encodeURIComponent(name)}`);
  return res.data;
};

export const getCompanyByLocation = async (location) => {
  const res = await api.get(`/Getbylocation/${encodeURIComponent(location)}`);
  return res.data;
};

export const getCompanyByIndustry = async (industry) => {
  const res = await api.get(`/Getbyindustry/${encodeURIComponent(industry)}`);
  return res.data;
};

export const getCompanyByNameAndLocation = async (name, location) => {
  const res = await api.get(
    `/GetbynameANDLocation/${encodeURIComponent(name)}/${encodeURIComponent(location)}`
  );
  return res.data;
};

export const updateCompany = async (id, company) => {
  const res = await api.put(`/Update/${id}`, company);
  return res.data;
};

export const deleteCompany = async (name, location) => {
  const res = await api.delete(`/Delete/${encodeURIComponent(name)}/${encodeURIComponent(location)}`);
  return res.data;
};
