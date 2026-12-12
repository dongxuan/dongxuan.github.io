# xuan's blog

文章原稿在 `source/_posts/`。文章目录、技术页和关于页分别在 `source/article/`、`source/technical/`、`source/about/`。主题在 `themes/Hacker/`，站点设置在 `_config.yml`。

## 写作和预览

使用 Node.js 22.14+ 或 24。在仓库的 `_hexo` 目录运行以下命令。

```sh
npm ci
npm run preview
```

打开 <http://127.0.0.1:4000/> 查看。按 Ctrl+C 结束预览。

用 `npx hexo new post "文章标题"` 创建新文章。旧文在文件头保留了数字地址，编辑时请保留 `permalink`。新文章默认使用文件名生成地址。在正文中插入 `<!--more-->` 可以指定首页摘要的结束位置。

## 同步到本地网站

运行 `npm run build` 可以只生成 `public/`。运行 `npm run sync` 会重新构建、检查站内路径，并将生成的文件复制到上一级仓库根目录。它会覆盖同名页面，请在源文件里编辑。它不会推送到 GitHub 或修改云盘。删改网址后，按命令输出检查不再生成的文件。

## 旧站配图

缺图位置用 `<!-- wp-image: 年份/月份/文件名 -->` 标记。找到 WordPress 备份后，将对应的 `wp-content/uploads/` 文件按原目录放入 `source/images/uploads/`，将注释替换为 Markdown 图片引用。例如 `![图注](/images/uploads/2013/02/1.jpg)`。一篇文章的配图全部补齐后，删除文件头的 `missing_images: true`，再运行同步命令。
