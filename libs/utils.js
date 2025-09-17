import { sleep } from 'k6';

/**
 * 生成随机等待时间
 * @param {number} min - 最小等待时间(秒)
 * @param {number} max - 最大等待时间(秒)
 * @returns {Promise}
 */
export function randomWait(min = 1, max = 3) {
  return sleep(Math.random() * (max - min) + min);
}

/**
 * 从数组中随机选择一个元素
 * @param {Array} array - 源数组
 * @returns {any} 随机元素
 */
export function getRandomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * 创建请求头
 * @param {string} contentType - 内容类型
 * @param {string} token - 认证令牌
 * @returns {Object} 请求头对象
 */
export function createHeaders(contentType = 'application/json', token = null) {
  const headers = {
    'Content-Type': contentType,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
}
