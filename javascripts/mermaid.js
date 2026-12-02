document.addEventListener("DOMContentLoaded", async () => {
  mermaid.initialize({ startOnLoad: false });

  // 显式取 textContent 并渲染，避免 Mermaid 直接从 innerHTML 解析时混入标签
  const blocks = document.querySelectorAll("div.mermaid");
  for (const [index, block] of blocks.entries()) {
    const source = block.textContent.trim();
    try {
      const { svg } = await mermaid.render(`mermaid-diagram-${index}`, source);
      block.innerHTML = svg;
    } catch (error) {
      block.textContent = `mermaid 渲染失败：${error.message}`;
    }
  }
});
