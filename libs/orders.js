import http from 'k6/http';
import { check } from 'k6';
import { createHeaders } from './utils.js';
import { HOST } from '../main.js';

// 订单API端点
const ORDERS_BASE_URL = 'http://127.0.0.1:5000/orders';

/**
 * 创建订单
 * @param {string} token - 认证令牌
 * @param {number} productId - 产品ID
 * @param {number} quantity - 数量
 * @returns {boolean} 是否下单成功
 */
export function createOrder(token, productId, quantity = 1) {
  const payload = JSON.stringify({
    product_id: productId,
    quantity,
  });

  const params = {
    headers: createHeaders('application/json', token),
  };

  const response = http.post(`${ORDERS_BASE_URL}/`, payload, params);

  return check(response, {
    '下单成功': (r) => r.status === 201,
    '收到订单ID': (r) => r.json('order_id') !== '',
  });
}

/**
 * 获取订单列表
 * @param {string} token - 认证令牌
 * @returns {Array} 订单列表
 */
export function getOrders(token) {
  const params = {
    headers: createHeaders('application/json', token),
  };

  const response = http.get(`${ORDERS_BASE_URL}/`, params);

  if (response.status === 200) {
    return response.json();
  }

  return [];
}
