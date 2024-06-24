import { disconnectWallet } from '@/redux/slices/wallet-slice';
import { store } from '@/redux/store';
import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { toast } from 'react-toastify';
const debounce = require('lodash.debounce');

// axios client side
export class AxiosCSRequest {
  private instance: AxiosInstance;
  constructor(baseURL: string, version?: string) {
    this.instance = axios.create({
      baseURL: `${baseURL}${version ? version : ''}`,
      //   headers: {
      //     ...this.getHeaderConfig(),
      //   },
    });
    this.interceptorsRequest();
    this.interceptorsResponse();
  }

  interceptorsRequest() {
    this.instance.interceptors.request.use(
      async (config) => {
        const accessToken = store.getState().authSlice.token;
        if (accessToken) {
          config.headers['Authorization'] = `Bearer ${accessToken}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );
  }

  interceptorsResponse() {
    this.instance.interceptors.response.use(
      (response) => response.data,
      (error) => {
        if (!error?.response?.status) {
          return Promise.reject('network_error');
        }
        // if (error.response.status === 401 && !window.location.href.includes('/login')) {
        if (error?.response?.status === 401) {
          store.dispatch(disconnectWallet());
          window.location.pathname = '/login';
        }

        return Promise.reject(
          (error.response && error?.response?.data) || 'Wrong Services'
        );
      }
    );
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

  post(endpoint, body = {}): Promise<any> {
    return this.instance.post(endpoint, body);
  }

  postFormData(endpoint, body: FormData) {
    return this.instance.post(endpoint, body, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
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
