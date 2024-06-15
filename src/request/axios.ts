import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { toast } from 'react-toastify';
const debounce = require('lodash.debounce');

// axios client side
export class AxiosCSRequest {
  private instance: AxiosInstance;
  constructor(baseURL: string, version?: string) {
    const instance = axios.create({
      baseURL: `${baseURL}${version ? version : ''}`,
      //   headers: {
      //     ...this.getHeaderConfig(),
      //   },
    });
    instance.interceptors.response.use(this.handelSuccess, this.handelError);
    this.instance = instance;

    // // before init instance
    // this.setAccessToken();
  }

  //   setAccessToken() {
  //     this.setTokenRequest(localStorage.getItem('access_token') as string);
  //   }

  //   setRefreshTokenToken() {
  //     this.setTokenRequest(localStorage.getItem('refresh_token') as string);
  //   }

  //   setTokenRequest(token: string) {
  //     if (token) {
  //       this.instance.defaults.headers.common[
  //         'authorization'
  //       ] = `Bearer ${token}`;
  //     }
  //   }

  handelSuccess(response) {
    return response.data;
  }

  handelError = debounce((error) => {
    if (error.code == 'ERR_NETWORK') {
      toast.error('Network error');
    } else {
      toast.error(error.response?.data?.data?.message);
    }
    return Promise.reject(error?.response?.data);
  }, 1000);

  //   getHeaderConfig(isFormData = false) {
  //     return {
  //       'Content-type': isFormData ? 'multipart/form-data' : 'application/json',
  //     };
  //   }

  async get(
    endpoint,
    params = {},
    options: AxiosRequestConfig = {}
  ): Promise<any> {
    return await this.instance.get(endpoint, { params, ...options });
  }

  post(endpoint, body = {}) {
    return this.instance.post(endpoint, body);
  }

  async put(endpoint, body = {}): Promise<any> {
    return this.instance.put(endpoint, body);
  }

  async patch(endpoint, body = {}): Promise<any> {
    return this.instance.patch(endpoint, body);
  }

  async delete(endpoint): Promise<any> {
    return this.instance.delete(endpoint);
  }
}
