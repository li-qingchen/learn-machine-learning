# Learn Anything

通用技术学习笔记模板：**MkDocs (shadcn 主题) + uv + GitHub Actions**。

- `main` 分支只放源码（`src/`）和文档源文件（`docs/`）
- `gh-pages` 分支只放构建后的静态站点，由 CI 自动推送
- 本地用 uv 管理依赖，CI 复用同一份 `uv.lock`，不会出现"本地能跑、CI 跑不了"

## 用模板创建新项目

1. 在 GitHub 仓库页点击 **Use this template → Create a new repository**。
2. 修改 `mkdocs.yml` 顶部三处占位符：

   ```yaml
   site_url: https://<你的用户名>.github.io/<仓库名>/
   repo_name: <你的用户名>/<仓库名>
   repo_url: https://github.com/<你的用户名>/<仓库名>
   ```

   注意 `site_url` 末尾的 `/` 不能省略。

3. 在仓库 Settings → Pages → Build and deployment 中，把 Source 设为 **Deploy from a branch**，分支选 `gh-pages`、目录选 `/ (root)`。
4. 在 Settings → Actions → General → Workflow permissions 中勾选 **Read and write permissions**。
5. 推送任意提交到 `main`，Actions 会自动创建 `gh-pages` 分支并发布。

## 本地开发

```bash
uv sync                 # 安装依赖（默认包含 docs 依赖组）
uv run mkdocs serve     # 启动本地预览：http://127.0.0.1:8000
uv run mkdocs build --strict   # 本地执行与 CI 一致的严格构建
```

如果 `src/` 里是 Python 学习代码，运行时依赖直接加到 `[project].dependencies` 即可：

```bash
uv add numpy scikit-learn
uv run python src/your_script.py
```

CI 用的是 `uv sync --frozen --only-group docs`，**只安装 docs 依赖组**。所以你的机器学习依赖再重，也不会拖慢 Actions 的文档构建。

目录结构：

```text
.
├── docs/                     # Markdown 文档源文件
│   ├── index.md
│   ├── examples.md           # 公式 / 代码 / mermaid 冒烟测试页
│   └── javascripts/          # 仅 mermaid 初始化脚本（公式由主题自带 KaTeX 处理）
├── src/                      # 源代码，任意语言
├── .github/workflows/        # 自动部署流水线
├── mkdocs.yml                # 站点配置
├── pyproject.toml            # 依赖声明（docs 依赖组）
└── uv.lock                   # 锁定文件，本地与 CI 共用
```

新增文档后，在 `mkdocs.yml` 的 `nav` 中登记路径；不写 `nav` 也能生成站点，但侧边栏顺序会按文件名排。

## 依赖更新

改完 `pyproject.toml` 里的依赖后执行：

```bash
uv lock          # 更新 uv.lock
uv sync --frozen # 按锁文件同步本地环境
```

`uv.lock` 必须提交到仓库，CI 用 `uv sync --frozen --only-group docs` 按它安装文档组，保证构建可复现且不受运行时依赖影响。

## 主题与能力

使用 [mkdocs-shadcn](https://github.com/asiffer/mkdocs-shadcn) 主题（shadcn/ui 风格的 MkDocs 端口）。已配置：

- LaTeX 数学公式：`$...$` / `$$...$$`，主题自动加载 KaTeX，无需手写 JS
- 代码高亮：Pygments + shadcn 明暗两套配色
- 多语言标签页、admonition 提示块、任务列表
- mermaid 流程图：主题未内置，通过 `extra_javascript` 单独接入，不需要可删掉 `javascripts/mermaid.js` 和 `mkdocs.yml` 里对应的两项

## License

MIT
