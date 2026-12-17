import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"人物名录","description":"","frontmatter":{"title":"人物名录"},"headers":[],"relativePath":"figures/index.md","filePath":"figures/index.md","lastUpdated":null}');
const _sfc_main = { name: "figures/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="人物名录" tabindex="-1">人物名录 <a class="header-anchor" href="#人物名录" aria-label="Permalink to &quot;人物名录&quot;">​</a></h1><p>本栏目记录符氏历代先贤与各行各业有代表性的族人，按时代或支系编排。</p><h2 id="规划收录" tabindex="-1">规划收录 <a class="header-anchor" href="#规划收录" aria-label="Permalink to &quot;规划收录&quot;">​</a></h2><ul><li>古代先贤</li><li>近现代人物</li><li>当代乡贤与行业代表</li></ul><div class="tip custom-block"><p class="custom-block-title">资料征集中</p><p>本栏目内容正在整理。若您有族人传记、事迹材料等资料，欢迎通过<a href="/about">关于本站</a>页面联系补充。</p></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("figures/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
