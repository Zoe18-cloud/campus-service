# campus‑service 校园服务小程序
> 课程综合大作业，同时可作为测试开发简历项目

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
2. 测试开发方向简历实战项目，包含业务后端、前后端、接口自动化测试完整链路。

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
