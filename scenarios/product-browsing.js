// scenarios/product-browsing.js
import { group } from 'k6';
import { randomWait } from '../libs/utils.js';
import { login, logout } from '../libs/auth.js';
import { getProducts, getProductDetail } from '../libs/products.js';

export function productBrowsingScenario(user) {
  // 用户登录
  const authToken = group('用户登录', () => {
    return login(user.username, user.password);
  });

  if (!authToken) return;

  // 浏览产品列表
  group('浏览产品列表', () => {
    const products = getProducts();
    randomWait(2, 5); // 模拟浏览时间
  });

  // 查看产品详情
  group('查看产品详情', () => {
    const products = getProducts();
    if (products.length > 0) {
      const product = products[0]; // 选择第一个产品
      getProductDetail(product.id);
      randomWait(3, 8); // 模拟查看详情时间
    }
  });

  // 用户登出
  group('用户登出', () => {
    logout(authToken);
  });
}
