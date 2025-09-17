import http from 'k6/http';
import { check } from 'k6';
import { createHeaders } from './utils.js';
import { HOST } from '../main.js';

// 认证 API断点
const AUTH_BASE_URL = 'http://127.0.0.1:5000/auth';

export function login(username, password) {
  const payload = JSON.stringify({
      username,
      password,
  })

  const params = {
    headers: createHeaders(),
  }

  const response = http.post(`${AUTH_BASE_URL}/token/login/`, payload, params);

  const success = check(response, {
    '登陆成功': (r) => r.status === 200,
    '收到访问令牌': (r) => r.json('access') !== '',
  });

  return success ? response.json('access') : null;
}

/**
 * 用户登出
 * @param {string} token - 认证令牌
 * @returns {boolean} 是否登出成功
 */
export function logout(token) {
  const params = {
    headers: createHeaders('application/json', token),
  };

  const response = http.post(`${AUTH_BASE_URL}/token/logout/`, null, params);

  return check(response, {
    '登出成功': (r) => r.status === 204 || r.status === 200,
  });
}
