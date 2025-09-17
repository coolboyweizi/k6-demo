## 1. 案例介绍

#### 环境准备

1. 安装`K6`

```shell
# almalinux 9.6
rpm -ivh https://github.com/grafana/k6/releases/download/v1.2.3/k6-v1.2.3-linux-amd64.rpm
```

2. 使用`docker-compose`启动`flink-demo`

```shell
# docker-compose
docker-compose build
docker-compose up -d
```

3. 使用`python3`启动`flink-demo`

```pyyhon
python3 -m pip install flask
python3 main.py
```


#### 验证测试

```shell
 k6 run main.js
```

## 2. K6说明


#### 代码结构
```shell
├── data
│   └── test-data.js  # 测试数据，
├── libs
│   ├── auth.js		  # 用户认证, 登录和注销
│   ├── orders.js	  # 订单流程，创建与查询
│   ├── products.js   # 产品查看流程
│   └── utils.js 	  # 工具函数
├── main.js			  # 操作入口
└── scenarios		  # 测试场景
    ├── ecommerce.js     		# 登录 -> 创建订单 -> 登出
    └── product-browsing.js		# 登录 -> 查询产品 -> 登出
```

