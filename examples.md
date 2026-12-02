# 功能示例

这一页用来验证模板的关键能力。如果公式和代码都渲染正常，就可以放心写笔记了。

## 数学公式

主题自带 KaTeX，直接写 LaTeX 即可，不需要引入任何脚本。

行内公式：贝叶斯公式 $P(A \mid B) = \dfrac{P(B \mid A)P(A)}{P(B)}$。

块级公式：

$$
\mathcal{L}(\theta) = -\frac{1}{N}\sum_{i=1}^{N}\log p_{\theta}(y_i \mid x_i)
$$

多行对齐：

$$
\begin{aligned}
f(x) &= x^2 + 2x + 1 \\
     &= (x + 1)^2
\end{aligned}
$$

## 代码高亮

基于 Pygments，shadcn 提供明暗两套代码配色：

```python
import numpy as np

def mse(y_true: np.ndarray, y_pred: np.ndarray) -> float:
    """均方误差"""
    return float(np.mean((y_true - y_pred) ** 2))
```

行内代码用 `uv run mkdocs serve` 即可预览。

## 多语言标签页

=== "Python"

    ```python
    def add(a, b):
        return a + b
    ```

=== "JavaScript"

    ```javascript
    function add(a, b) {
      return a + b;
    }
    ```

## 提示块

!!! note "科普一下"
    `pymdownx.arithmatex` 生成公式节点，KaTeX 由主题自动加载，页面切换后也能正常渲染。

!!! warning "注意"
    修改 `pyproject.toml` 的依赖后，记得运行 `uv lock` 更新 `uv.lock`，否则 CI 仍会按旧锁文件安装。

## 流程图

```mermaid
flowchart LR
    A[编写 Markdown] --> B[git push main]
    B --> C[GitHub Actions]
    C --> D[gh-pages 分支]
```

## 任务列表

- [x] 公式渲染
- [x] 代码高亮
- [x] 自动部署
- [ ] 写下第一篇笔记
