import { Trend, Counter, Rate } from 'k6/metrics';
import { testUsers } from './data/test-data.js';
import { getRandomElement } from './libs/utils.js';

// 引入场景测试
import { ecommerceScenario } from './scenarios/ecommerce.js';
import { productBrowsingScenario } from './scenarios/product-browsing.js'

// 定义路由地址
export const HOST = 'http://127.0.0.1';

// 这里可以约定公共指标,具体模块指标在子任务执行
export const loginDuration = new Trend('login_duration');
export const orderDuration = new Trend('order_duration');
export const logoutDuration = new Trend('logout_duration');
export const successfulOrders = new Counter('successful_orders');
export const failedOrders = new Counter('failed_orders');
export const orderCreatedRate = new Rate('order_created_rate');

// 支持的场景
let scenario_list = [
  {'name': 'ecomerce', 'task': ecommerceScenario },
  {'name': 'product', 'task': productBrowsingScenario }
]

// 触发的业务场景
const scenario_emit = __ENV.SCENARIO || 'all';

// 配置测试选项
export const options = {
  stages: [
    { duration: '30s', target: 10 }, // 在30秒内逐步增加到10个并发用户
    { duration: '1m', target: 10 },  // 保持10个并发用户1分钟
    { duration: '30s', target: 0 },  // 在30秒内逐步减少到0个用户
  ],
  // 配置通过率.
  thresholds: {
    http_req_duration: ['p(95)<2000'],      // 请求失效占比
    http_req_failed: ['rate<0.1'],          // 请求失败率应
    'order_created_rate': ['rate > 0.95'],  // 订单通过率
  },
};

// 主测试函数
export default function () {
  // 获取随机用户
  const user = getRandomElement(testUsers);

  // 过滤不需要执行的task
  scenario_list = scenario_list.filter(function(element){
      return scenario_emit == 'all' || scenario_emit == element.name
  })

  // 执行业务场景
  scenario_list.forEach(function(element){
      console.log(`Start Task ${element.name}`)
      element.task(user);
  })
}

