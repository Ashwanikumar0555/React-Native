import axios from 'axios'
import { ENV } from '../config/env'
import { getToken } from '../utils/storage'

export const API = axios.create({
  baseURL: ENV.API_URL,
})

API.interceptors.request.use(async (config) => {
  const token = await getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})