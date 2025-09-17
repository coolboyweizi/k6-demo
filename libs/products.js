import http from 'k6/http';
import { check } from 'k6';
import { createHeaders } from './utils.js';
import { HOST } from '../main.js';

// 产品API端点
const PRODUCTS_BASE_URL = 'http://127.0.0.1:5000/products';

/**
 * 获取产品列表
 * @returns {Array} 产品列表
 */
export function getProducts() {
  const params = {
    headers: createHeaders(),
  };

  const response = http.get(`${PRODUCTS_BASE_URL}/`, params);

  if (response.status === 200) {
    return response.json();
  }

  return [];
}

/**
 * 获取产品详情
 * @param {number} productId - 产品ID
 * @returns {Object|null} 产品详情或null
 */
export function getProductDetail(productId) {
  const params = {
    headers: createHeaders(),
  };

  const response = http.get(`${PRODUCTS_BASE_URL}/${productId}/`, params);

  if (response.status === 200) {
    return response.json();
  }

  return null;
}
