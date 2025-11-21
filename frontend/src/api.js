import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const uploadFile = (file) => {
  const fd = new FormData();
  fd.append("file", file);

  return API.post("/review", fd, {
    headers: { "Content-Type": "multipart/form-data" }
  });
};
