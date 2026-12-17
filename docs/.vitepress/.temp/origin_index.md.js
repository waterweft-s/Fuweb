import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"源流概述","description":"","frontmatter":{"title":"源流概述"},"headers":[],"relativePath":"origin/index.md","filePath":"origin/index.md","lastUpdated":null}');
const _sfc_main = { name: "origin/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="源流概述" tabindex="-1">源流概述 <a class="header-anchor" href="#源流概述" aria-label="Permalink to &quot;源流概述&quot;">​</a></h1><p>本栏目整理符氏的得姓渊源、历史迁徙与支系分布，力求资料来源清晰、可追溯。</p><h2 id="规划收录" tabindex="-1">规划收录 <a class="header-anchor" href="#规划收录" aria-label="Permalink to &quot;规划收录&quot;">​</a></h2><ul><li>得姓渊源与早期世系</li><li>历代迁徙与各地分布</li><li>郡望、堂号与相关考据</li><li>各地支系概况</li></ul><div class="tip custom-block"><p class="custom-block-title">资料征集中</p><p>本栏目内容正在整理。若您有族谱、碑刻、老照片等线索，欢迎通过<a href="/about">关于本站</a>页面联系补充。</p></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("origin/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
