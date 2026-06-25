import axios from 'axios';

const request = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 10000,
});

request.interceptors.response.use(
  response => {
    const { data } = response;
    if (data.code !== 200) {
      alert(data.message || '请求失败');
      return Promise.reject(data);
    }
    return data;
  },
  error => {
    alert('网络错误，请稍后重试');
    return Promise.reject(error);
  }
);

export default request;
