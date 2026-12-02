# Learn Anything

一个用于技术学习的文档站模板。基于 **MkDocs + mkdocs-shadcn** 主题，用 **uv** 管理依赖，通过 **GitHub Actions** 自动把文档部署到 `gh-pages` 分支。

## 快速开始

```bash
uv sync                 # 安装文档依赖（含 math / code 支持）
uv run mkdocs serve     # 本地预览 http://127.0.0.1:8000
```

写完文档后：

```bash
git add .
git commit -m "docs: 更新笔记"
git push origin main
```

推送后 GitHub Actions 会自动构建并发布，不需要手动生成静态文件。

## 目录约定

| 路径                           | 用途                |
|------------------------------|-------------------|
| `src/`                       | 源代码，放任意语言的实现代码    |
| `docs/`                      | 文档源文件，只写 Markdown |
| `mkdocs.yml`                 | 站点配置、导航、主题        |
| `pyproject.toml` / `uv.lock` | 依赖声明与锁定文件         |
| `.github/workflows/`         | 自动部署流水线           |

`main` 分支只保留上表中的源文件；`gh-pages` 分支由 CI 独占，存放构建后的 `site/`，不要手动修改。

## 上手第一件事

打开 [`功能示例`](examples.md) 检查数学公式、代码高亮、代码标签页、mermaid 图是否都正常渲染。如果这一页显示正常，说明模板配置完整，可以开始写笔记了。

!!! tip "从模板创建新仓库后"
记得修改 `mkdocs.yml` 顶部的 `site_url`、`repo_name`、`repo_url` 三处占位符，详见仓库 README。
