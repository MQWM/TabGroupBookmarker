# TabGroupBookmarker

一个帮助用户将Chrome浏览器中的标签组快速保存为书签文件夹的扩展工具。

## 功能特性

- 将当前活动标签组一键保存为书签文件夹
- 批量保存所有已打开的标签组为书签
- 保存成功后自动关闭弹出窗口
- 失败时显示友好的错误提示

## 安装方法

1. 打开Chrome浏览器，进入扩展管理页面：`chrome://extensions/`
2. 开启右上角的「开发者模式」
3. 点击「加载已解压的扩展程序」按钮
4. 选择本项目的根目录进行加载

## 使用说明

1. 在Chrome浏览器中打开多个标签，并将它们组织为标签组
2. 点击扩展程序图标
3. 根据需要选择「保存当前标签组」或「保存所有标签组」
4. 扩展将自动在书签栏中创建对应名称的文件夹，并保存组内所有标签
5. 保存成功后，弹出窗口将自动关闭

## 文件结构

```
TabGroupBookmarker/
├── .gitignore          # Git忽略规则文件
├── images/             # 扩展图标文件
│   ├── icon128.png     # 128x128像素图标
│   ├── icon48.png      # 48x48像素图标
│   └── icon16.png      # 16x16像素图标
├── manifest.json       # 扩展配置文件
├── popup.html          # 弹出窗口HTML文件
├── popup.js            # 弹出窗口JavaScript逻辑
└── README.md           # 项目说明文档
```

## 技术细节

- 基于Chrome扩展Manifest V3开发
- 使用Chrome扩展API：`chrome.tabGroups`、`chrome.tabs`、`chrome.bookmarks`
- 支持中文显示（已添加UTF-8编码声明）

## 权限说明

- `tabGroups`: 访问浏览器标签组信息
- `tabs`: 访问标签信息
- `bookmarks`: 创建和管理书签
- `storage`: 存储扩展设置

## 开发说明

如果您想修改或扩展此项目，请按照以下步骤操作：

1. 克隆本仓库到本地
2. 修改相应的文件
3. 在Chrome扩展管理页面重新加载扩展以应用更改

## License

MIT License

© 2024 TabGroupBookmarker