import random

from flask import Flask, request, jsonify
import secrets
from datetime import datetime, timedelta
from functools import wraps

app = Flask(__name__)

# 模拟用户数据库
users = {
    "admin": {"password": "admin123", "role": "admin"},
    "user1": {"password": "pass1", "role": "user"},
    "user2": {"password": "pass2", "role": "user"},
    "user3": {"password": "pass3", "role": "user"},
    "user4": {"password": "pass4", "role": "user"},
    "user5": {"password": "pass5", "role": "user"},
    "user6": {"password": "pass6", "role": "user"},
    "user7": {"password": "pass7", "role": "user"},
    "user8": {"password": "pass8", "role": "user"},
    "user9": {"password": "pass9", "role": "user"},
    "user10": {"password": "pass10", "role": "user"},
    "user11": {"password": "pass11", "role": "user"},
}

# 模拟产品数据
products = {
    10001: 'apple',
    10002: 'banana',
    10003: 'orange',
    10004: 'peach',
    10005: 'peach',
    10006: 'pineapple',
}

# 存储有效 token 和对应的用户信息
active_tokens = {}

# 存储创建的 order信息
user_orders = {}

# 生成 token 的函数
def generate_token():
    return secrets.token_hex(16)

# Token 验证装饰器
def auth(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None

        # 从请求头获取 token
        if 'Authorization' in request.headers:
            auth_header = request.headers['Authorization']
            if auth_header.startswith('Bearer '):
                token = auth_header.split(' ')[1]

        if not token:
            return jsonify({'message': 'Token is missing!'}), 401

        # 验证 token 是否有效
        if token not in active_tokens:
            return jsonify({'message': 'Token is invalid!'}), 401

        # 检查 token 是否过期
        if active_tokens[token]['expires_at'] < datetime.now():
            # 移除过期 token
            del active_tokens[token]
            return jsonify({'message': 'Token has expired!'}), 401

        # 将用户信息添加到请求上下文中
        user_dict = active_tokens[token]['user']
        request.current_user = user_dict

        return f(*args, **kwargs)

    return decorated


# 登录路由
@app.route('/auth/token/login/', methods=['POST'])
def login():
    username = request.json.get('username')
    password = request.json.get('password')

    # 验证用户凭证
    if username not in users or users[username]['password'] != password:
        return jsonify({'message': 'Invalid credentials!'}), 401

    # 生成 token
    token = generate_token()

    # 存储 token 信息（设置1小时后过期）
    expires_at = datetime.now() + timedelta(hours=1)
    active_tokens[token] = {
        'user': username,
        'expires_at': expires_at
    }

    return jsonify({
        'access': token,
        'expires_at': expires_at.isoformat()
    })

# 登出路由
@app.route('/auth/token/logout/', methods=['POST'])
@auth
def logout():
    token = None

    if 'Authorization' in request.headers:
        auth_header = request.headers['Authorization']
        if auth_header.startswith('Bearer '):
            token = auth_header.split(' ')[1]

    if token and token in active_tokens:
        # 移除 token
        del active_tokens[token]
        return jsonify({'message': 'Successfully logged out!'}), 204

    return jsonify({'message': 'Token not found!'}), 400


# 获取订单信息
@app.route('/orders/', methods=['POST'])
@auth
def order_create():
    if random.choice(range(1, 1000)) < 50:
        return jsonify({'message': 'Random Order Failed'}), 400
    user = request.current_user
    order_id = random.choice(range(100000, 999999))
    if user_orders.get(user):
        user_orders[user].append(order_id)
    else:
        user_orders[user] = [order_id]

    return jsonify({
        'order_id' : order_id,
        'user': user,
    }), 201

# 获取订单详情
@app.route('/orders/', methods=['GET'])
@auth
def order_get():
    user = request.current_user
    if user_orders.get(user):
        return jsonify({}), 200
    return jsonify({}), 404

@app.route('/products/', methods=['GET'])
def product_list():
    if products:
        return jsonify({
            'products': products,
        }), 200
    return jsonify({}), 404

@app.route('/product/{id:int}', methods=['GET'])
def product_get(product_id):
    p = products.get(product_id)
    if p:
        return jsonify({'data': p}), 200
    return jsonify({'message': 'Product not found!'}), 404

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0')
