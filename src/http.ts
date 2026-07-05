import axios from 'axios'
import type { AxiosInstance } from 'axios'

class Http {
  instance: AxiosInstance
  constructor() {
    this.instance = axios.create({
      baseURL: `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline`,
      timeout: 5000
    })
  }
}

export const http = new Http().instance
export default http
