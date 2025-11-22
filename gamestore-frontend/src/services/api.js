import axios from "axios"

export const API = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
})

API.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("[v0] Error en API:", error.message)
    return Promise.reject(error)
  },
)
