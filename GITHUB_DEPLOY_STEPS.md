# 🚀 完整GitHub部署指南

## 步骤1: 在GitHub创建仓库

1. 访问 https://github.com/new
2. 填写信息：
   - Repository name: `nes-donkey-king3`
   - Description: Donkey Kong Country GBA web remake
   - Visibility: **Public** ✓
   - **不要勾选** "Initialize this repository with a README"
3. 点击 "Create repository"

## 步骤2: 推送到GitHub

在你的本地机器上执行这些命令：

```bash
cd /Users/I047794/workspace/git/nes-donkey-king3

# 添加GitHub仓库作为远程
git remote add origin https://github.com/wayzha/nes-donkey-king3.git

# 推送到GitHub
git push -u origin main
```

**如果提示输入密码：**
- 不要输入GitHub密码！
- 生成Personal Access Token:
  1. 访问: https://github.com/settings/tokens/new
  2. Select scopes: `repo`, `workflow`
  3. 生成token并复制
  4. 粘贴作为"password"

**或使用SSH（推荐）:**
```bash
# 如果设置了SSH key，使用这个地址
git remote add origin git@github.com:wayzha/nes-donkey-king3.git
git push -u origin main
```

## 步骤3: 启用GitHub Pages

1. 访问你的仓库: https://github.com/wayzha/nes-donkey-king3
2. 点击 **Settings**
3. 左侧菜单选 **Pages**
4. 在 "Build and deployment" 下:
   - **Source**: Deploy from a branch
   - **Branch**: main
   - **Folder**: /dist
5. 点击 **Save**

## 步骤4: 等待部署并验证

- 等待 2-3 分钟
- 在 "Deployments" 部分查看状态
- 你的游戏会在这里访问: **https://wayzha.github.io/nes-donkey-king3/**

## 验证推送是否成功

推送后运行：

```bash
git remote -v
# 应该显示:
# origin  https://github.com/wayzha/nes-donkey-king3.git (fetch)
# origin  https://github.com/wayzha/nes-donkey-king3.git (push)
```

---

需要我帮你执行什么步骤吗？
