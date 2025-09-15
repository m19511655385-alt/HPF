# CECF 2025 展会网站

这是CECF 2025中国电子消费博览会的官方H5网站，提供展会信息、日程安排、参展商名录、媒体合作伙伴及联系方式等内容。

## 项目结构

```
├── cecef-2025-h5.html  # 主要的H5网站文件
├── cecef-2025.html     # 备用网站文件
├── .gitignore          # Git忽略文件配置
└── README.md           # 项目说明文档
```

## 技术特点

- 使用HTML5、Tailwind CSS v3和JavaScript构建
- 响应式设计，适配桌面和移动设备
- 集成Font Awesome图标库和Chart.js数据可视化
- 包含动画效果和交互功能
- 使用CDN引入外部资源

## 通过GitHub Pages部署指南

### 1. 创建GitHub仓库

- 登录GitHub，创建一个新的仓库
- 仓库名称建议使用：`your-username.github.io`（个人主页）或任意名称（项目页面）

### 2. 准备文件

确保包含以下文件：
- HTML文件（`cecef-2025-h5.html`）
- `.gitignore`文件（已创建）
- `README.md`文件（本文件）

### 3. 上传文件到GitHub

使用Git命令或GitHub Desktop将文件上传到仓库：

```bash
# 初始化本地仓库（如果尚未初始化）
git init

# 添加所有文件
git add .

# 提交更改
git commit -m "Initial commit"

# 连接到GitHub仓库
git remote add origin https://github.com/your-username/your-repository-name.git

# 推送到GitHub
git push -u origin main
```

### 4. 启用GitHub Pages

1. 进入GitHub仓库的"Settings"页面
2. 滚动到"Pages"部分
3. 在"Source"下拉菜单中选择分支（通常是`main`或`master`）
4. 选择根目录（`/root`）
5. 点击"Save"按钮
6. 等待几分钟，GitHub Pages就会部署你的网站

### 5. 访问网站

部署完成后，你可以通过以下URL访问网站：
- 个人主页：`https://your-username.github.io`
- 项目页面：`https://your-username.github.io/your-repository-name`

## 注意事项

- 网站使用CDN引入外部资源，请确保网络连接正常
- 静态资源（如图标和样式）通过picsum.photos和CDN链接提供
- 如需自定义域名，请在GitHub Pages设置中添加CNAME记录

## 更新日志

- 2024年：创建网站并添加基本功能
- 添加参展商名录、战略媒体和合作伙伴板块
- 实现响应式设计和交互效果