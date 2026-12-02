# campus‑service 校园服务小程序
> 课程综合大作业，同时可作为测开项目

## 项目简介
校园服务小程序，包含**uni‑app移动端学生端**、**Vue3 PC管理后台**、**Express后端接口服务**。
主要实现校园失物招领与校园活动报名两大业务：
- 学生端：发布失物/寻物信息，浏览已审核招领内容；浏览校园活动、活动报名与取消报名，查看个人发布、个人报名记录。提交的失物信息需要经过管理员审核才对外展示。
- PC管理端：管理员审核失物招领内容，维护校园活动，查看并导出活动报名名单，完成内容管控。

## 技术栈
- 后端：Express + MySQL8.0，JWT鉴权，RESTful API
- PC管理端：Vue3 + Element‑Plus
- 移动端：Uni‑App（支持H5、微信小程序双端）
- 自动化测试：Python + Pytest + Allure，接口自动化测试

## 项目用途
1. 网页前端技术综合课程作业，遵循需求与设计说明书完成开发交付；
2. 测开方向实战项目，包含业务后端、前后端、接口自动化测试完整链路。

## 仓库目录简要说明
- `backend/` Express后端源码
- `pc‑admin/` Vue3 PC管理后台
- `uniapp‑mobile/` Uni‑App移动端代码
- `test/` Pytest接口自动化测试脚本、测试报告
- `docs/` 需求文档、测试报告、AI素材记录等交付文档

## 快速启动
> 需要本地提前安装 Node.js、MySQL8.0、Python3

### 后端服务
```bash
cd backend
npm install
# 修改 .env 文件中数据库、JWT配置
node src/server.js


```markdown
## 快速启动
需要本地提前安装 Node.js、MySQL8.0、Python3

### 后端服务
```bash
cd backend
npm install
# 修改 .env 文件中数据库、JWT配置
node src/server.js
```

## 接口文档
基础地址：`http://localhost:3000/api`
认证方式：部分接口需要在请求头携带 token：`Authorization: Bearer {token}`

### 用户模块
1. 用户注册
- 请求方式：POST
- 路径：/user/register
- 请求体：
```json
{
  "username": "test",
  "password": "123456",
  "phone": "13800138000"
}
```
- 返回示例：
```json
{
  "code": 200,
  "msg": "注册成功",
  "data": {}
}
```

2. 用户登录
- 请求方式：POST
- 路径：/user/login
- 请求体：
```json
{
  "username": "test",
  "password": "123456"
}
```
- 返回示例：
```json
{
  "code": 200,
  "msg": "登录成功",
  "data": {
    "token": "xxxx.xxxx.xxxx",
    "username": "test"
  }
}
```

3. 获取用户列表（测试接口）
- 请求方式：GET
- 路径：/user/list
- 请求头：Authorization: Bearer {token}
- 返回：用户数组

## 自动化测试说明
使用 Python + Pytest 编写接口自动化用例，搭配 Allure 生成测试报告。
测试目录：`backend/test/`
执行命令：
```bash
pytest
```

## 后续待开发模块
- 失物招领模块（发布、查询、认领）
- 校园公告模块
```
