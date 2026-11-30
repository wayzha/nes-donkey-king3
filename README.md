# Donkey Kong - GBA Web Emulator

Classic NES Series: Donkey Kong (GBA) 网页版模拟器。

## 在线游玩

使用 EmulatorJS (mGBA 核心) 在浏览器中运行 GBA ROM，实现 100% 还原。

## 操作说明

| 按键 | 功能 |
|------|------|
| 方向键 | 移动 |
| Z | A 键 |
| X | B 键 |
| Enter | 开始 |
| Shift | 选择 |

移动端自动显示触屏控制。

## 开发

```bash
bun run dev      # 本地开发服务器 (http://localhost:3000)
bun run build    # 构建到 dist/
```

## 部署

推送到 `main` 分支自动通过 GitHub Actions 部署到 GitHub Pages。
