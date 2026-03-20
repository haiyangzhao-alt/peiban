# 心灵岛后端部署

当前安卓包聊天失败的根因，是它还在依赖你电脑本地的 `http://127.0.0.1:8787/api` 和 `adb reverse`。

要彻底稳定，必须把后端部署到一个公网 HTTPS 地址，例如：

- `https://api.xinlingdao.app`
- `https://xinlingdao-api.up.railway.app`
- `https://xinlingdao-api.onrender.com`

## 当前项目已具备的部署条件

- 后端入口：`server/index.js`
- 健康检查：`/api/health`
- PostgreSQL：通过 `DATABASE_URL` 连接
- AI 模型：通过 `OPENAI_API_KEY / OPENAI_MODEL / OPENAI_BASE_URL`
- Docker：已提供根目录 `Dockerfile`

## 必填环境变量

```env
HOST=0.0.0.0
PORT=8787
DATABASE_URL=postgresql://...
CORS_ORIGIN=https://localhost,capacitor://localhost,http://localhost,http://127.0.0.1,https://你的正式前端域名
OPENAI_API_KEY=你的Key
OPENAI_MODEL=glm-5-turbo
OPENAI_BASE_URL=https://api.z.ai/api/paas/v4/
```

说明：
- `DATABASE_URL` 必须是公网可访问的 PostgreSQL
- `CORS_ORIGIN` 生产环境至少要包含你的正式前端域名
- 安卓 Capacitor 包如果直接请求公网 HTTPS，不再需要 `adb reverse`

## Railway 部署

官方文档：
- [Railway Dockerfiles](https://docs.railway.com/deploy/dockerfiles)
- [Railway Express Guide](https://docs.railway.com/guides/express)

步骤：
1. 把当前仓库推到 GitHub。
2. 在 Railway 新建 Project。
3. 添加一个 Postgres 服务。
4. 添加当前仓库作为 App 服务。
5. 在 App 服务里设置环境变量：
   - `DATABASE_URL=${{Postgres.DATABASE_URL}}`
   - 其余变量按上面的模板填
6. 在 Networking 里生成公网域名。
7. 部署完成后访问：
   - `https://你的域名/api/health`

## Render 部署

官方文档：
- [Render Docs](https://render.com/docs/)
- [Render Postgres](https://render.com/docs/postgresql)

当前仓库已经带了：
- [render.yaml](C:/Users/ocean/Documents/peiban/render.yaml)

步骤：
1. 把当前仓库推到 GitHub。
2. 在 Render 选择 `New +` -> `Blueprint`。
3. 选择这个仓库，Render 会自动识别：
   - `xinlingdao-api`
   - `xinlingdao-db`
4. 在创建时只需要补：
   - `OPENAI_API_KEY`
5. 部署完成后访问：
   - `https://你的域名/api/health`

这套 Blueprint 当前默认：
- Web service：`free`
- Postgres：`free`

如果后面你要更稳定，可以把 [render.yaml](C:/Users/ocean/Documents/peiban/render.yaml) 里的：
- `plan: free`
改成：
- Web：`starter`
- Postgres：`basic-256mb`

## 安卓正式包的打法

当你拿到正式后端地址后，先把 `.env` 里的：

```env
VITE_NATIVE_API_BASE_URL=https://你的正式后端域名/api
```

然后重新打包：

```bash
npm run build:android
```

这样安卓包会直接走正式公网后端，不再依赖本机调试映射。

## 上线前验收

至少确认这 4 项：

1. `GET /api/health` 返回 `ok: true`
2. `POST /api/chat` 返回 `replyMode: openai`
3. 数据能写入正式 PostgreSQL
4. 安卓包断开 USB 后仍能正常聊天
