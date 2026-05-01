# 我的产品与小游戏作品集

这是一个可以直接部署到 Netlify Drop 或 GitHub Pages 的静态网站。

网站包含：

- 首页 `index.html`
- 作品集样式 `style.css`
- 首页脚本 `script.js`
- 游戏页 `game.html`
- 游戏逻辑 `game.js`
- 说明文档 `README.md`

## 如何本地运行

不需要安装依赖，也不需要启动服务器。

1. 打开项目文件夹。
2. 双击 `index.html`。
3. 浏览器会打开首页。
4. 点击项目卡片进入 `0.1s 极限点击` 小游戏。

也可以直接双击 `game.html` 打开游戏页。

## 如何部署到 Netlify Drop

1. 打开 Netlify Drop 页面：https://app.netlify.com/drop
2. 把整个项目文件夹拖到页面中。
3. 等待上传完成。
4. Netlify 会生成一个公开网址。
5. 把这个网址发给别人，对方点击即可游玩。

## 如何上传到 GitHub

1. 登录 GitHub：https://github.com
2. 点击右上角 `+`，选择 `New repository`。
3. 输入仓库名称，例如 `click-game-portfolio`。
4. 创建仓库。
5. 在仓库页面点击 `Add file`，再点击 `Upload files`。
6. 上传这些文件：
   - `index.html`
   - `style.css`
   - `script.js`
   - `game.html`
   - `game.js`
   - `README.md`
7. 点击 `Commit changes` 保存。

## 如何开启 GitHub Pages

1. 进入你的 GitHub 仓库。
2. 点击 `Settings`。
3. 在左侧找到 `Pages`。
4. 在 `Build and deployment` 区域中，`Source` 选择 `Deploy from a branch`。
5. `Branch` 选择 `main`，文件夹选择 `/(root)`。
6. 点击 `Save`。
7. 等待 GitHub Pages 自动发布。

## 如何访问公开网址

开启 GitHub Pages 后，页面会显示一个公开网址，格式通常是：

```text
https://你的用户名.github.io/仓库名/
```

打开这个网址就能访问首页。

小游戏页面地址通常是：

```text
https://你的用户名.github.io/仓库名/game.html
```

如果刚开启 Pages 后打不开，请等待 1 到 3 分钟再刷新。
