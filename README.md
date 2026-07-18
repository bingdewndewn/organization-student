# 成都石室中学团委秘书处官方网站

纯静态页面站点，用于展示团委秘书处的介绍、活动集锦、招新信息与联系方式。

## 页面结构

| 页面 | 文件 | 说明 |
|------|------|------|
| 首页 | [index.html](index.html) | 秘书处介绍文字（可自行修改） |
| 活动集锦 | [activities.html](activities.html) | Bilibili 视频 + 时间线工作回顾（可无限下滑） |
| 招新 | [recruit.html](recruit.html) | 招新文字 + A4 海报 |
| 联系我们 | [contact.html](contact.html) | 两个微信二维码 + 说明文字 |

导航栏共四项：**首页 / 活动集锦 / 招新 / 联系我们**，右侧有"意向收集"按钮。

## 目录结构

```
├── index.html           # 首页
├── activities.html      # 活动集锦
├── recruit.html         # 招新
├── contact.html         # 联系我们
├── 团秘.jpg             # 导航栏 Logo
├── styles/
│   ├── style.css        # 全局基础样式（导航/页脚/滚动进度等）
│   └── pages.css        # 页面专属样式（时间线/视频/英雄区等）
├── scripts/
│   ├── config.js        # 站点配置（站点名、导航链接）
│   ├── navigation.js    # 导航栏渲染
│   ├── components.js    # 通用组件加载（页脚、滚动进度条）
│   └── main.js          # 通用交互（AOS、图片动效等）
└── components/
    ├── footer.html      # 页脚组件
    └── scroll-progress.html  # 滚动进度按钮组件
```

## 内容修改指南

### 1. 修改首页介绍文字

直接编辑 [index.html](index.html) 中 `.hero-content` 内的标题与段落即可。

### 2. 修改活动时间线

时间线数据内嵌在 [activities.html](activities.html) 的 `window.TIMELINE_DATA` 数组中，大约在第 72 行附近。

每条记录包含四个字段：

```js
{
    date: '2026.10',        // 日期
    title: '秋季文艺汇演',    // 标题
    desc: '……',             // 描述文字
    image: 'assets/xxx.jpg' // 图片地址（本地路径或网络链接）
}
```

- 想**新增**活动：在数组里复制一条，修改内容即可
- 想**删除**活动：直接删掉对应的对象
- 想**换图片**：把图片放到项目文件夹里，把 `image` 改成相对路径（如 `image: 'images/运动会.jpg'`）

> 时间线按数组顺序从上到下展示，最新的放最前面。

### 3. 修改招新海报

编辑 [recruit.html](recruit.html)，找到海报的 `<img>` 标签，把 `src` 改成你的海报图片路径。

### 4. 修改微信二维码

编辑 [contact.html](contact.html)，找到两个二维码的 `<img>` 标签，替换 `src` 即可。

### 5. 修改导航栏站点名 / 菜单

编辑 [scripts/config.js](scripts/config.js) 中的 `SITE_CONFIG` 对象：

- `SITE_NAME`：导航栏显示的站点名称
- `NAV_LINKS`：导航菜单项

### 6. 修改"意向收集"按钮跳转链接

编辑 [scripts/navigation.js](scripts/navigation.js)，找到 `.nav-cta-btn` 的 `<a>` 标签，把 `href="#"` 改成你的表单链接（如腾讯文档、问卷星等）。

## 本地预览

因为使用了 `fetch` 加载组件，直接双击 HTML 可能无法正常显示导航和页脚。建议用本地服务器打开：

**方式一：Python**
```bash
python -m http.server 8000
# 然后浏览器访问 http://localhost:8000
```

**方式二：VS Code Live Server 插件**

安装 "Live Server" 插件，右键 `index.html` → "Open with Live Server"。

## 技术栈

- 纯 HTML / CSS / JavaScript（无构建工具）
- AOS（滚动动画）
- Font Awesome（图标）
- Google Fonts（Poppins + Noto Sans SC）
