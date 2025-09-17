import { group } from 'k6';
import { randomWait, getRandomElement } from '../libs/utils.js';
import { login, logout } from '../libs/auth.js';
import { createOrder } from '../libs/orders.js';
import { getProducts } from '../libs/products.js';
import { testUsers, testProducts } from '../data/test-data.js';

// 自定义指标
import { loginDuration, orderDuration, logoutDuration, successfulOrders, failedOrders, orderCreatedRate } from '../main.js';

/**
 * 执行完整的电商场景测试
 * @param {Object} user - 用户对象
 */
export function ecommerceScenario(user) {
  // 用户登录
  let authToken = group('用户登录', () => {
    const loginStart = new Date();
    const token = login(user.username, user.password);
    loginDuration.add(new Date() - loginStart);

    return token;
  });

  // 如果登录失败，跳过后续步骤
  if (!authToken) {
    failedOrders.add(1);
    return;
  }

  // 用户下单
  group('用户下单', () => {
    const orderStart = new Date();
    const product = getRandomElement(testProducts);
    const success = createOrder(authToken, product.id, 1);
    orderDuration.add(new Date() - orderStart);

    if (success) {
      successfulOrders.add(1);
      failedOrders.add(0);
      orderCreatedRate.add(1);
    } else {
      successfulOrders.add(0);
      failedOrders.add(1);
      orderCreatedRate.add(0);
    }
  });

  // 随机等待时间，模拟真实用户行为
  randomWait(1, 3);

  // 用户登出
  group('用户登出', () => {
    const logoutStart = new Date();
    logout(authToken);
    logoutDuration.add(new Date() - logoutStart);
  });
}
