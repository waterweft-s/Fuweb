import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"世系与字辈","description":"","frontmatter":{"title":"世系与字辈"},"headers":[],"relativePath":"genealogy/index.md","filePath":"genealogy/index.md","lastUpdated":null}');
const _sfc_main = { name: "genealogy/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="世系与字辈" tabindex="-1">世系与字辈 <a class="header-anchor" href="#世系与字辈" aria-label="Permalink to &quot;世系与字辈&quot;">​</a></h1><p>本栏目整理符氏各支系的世系脉络、字辈排行与谱牒文献。</p><h2 id="规划收录" tabindex="-1">规划收录 <a class="header-anchor" href="#规划收录" aria-label="Permalink to &quot;规划收录&quot;">​</a></h2><ul><li>各支系世系表</li><li>字辈排行与释读</li><li>历次修谱记录</li><li>谱牒原件与影印资料</li></ul><div class="tip custom-block"><p class="custom-block-title">资料征集中</p><p>本栏目内容正在整理。若您有族谱、字辈表等资料，欢迎通过<a href="/about">关于本站</a>页面联系补充。</p></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("genealogy/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
