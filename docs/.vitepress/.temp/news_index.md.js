import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"最新动态","description":"","frontmatter":{"title":"最新动态"},"headers":[],"relativePath":"news/index.md","filePath":"news/index.md","lastUpdated":null}');
const _sfc_main = { name: "news/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="最新动态" tabindex="-1">最新动态 <a class="header-anchor" href="#最新动态" aria-label="Permalink to &quot;最新动态&quot;">​</a></h1><p>本栏目发布修谱进展、宗亲活动与网站公告。</p><h2 id="内容说明" tabindex="-1">内容说明 <a class="header-anchor" href="#内容说明" aria-label="Permalink to &quot;内容说明&quot;">​</a></h2><ul><li>修谱与资料整理进展</li><li>宗亲联谊、祭祖活动</li><li>通知与公告</li></ul><div class="tip custom-block"><p class="custom-block-title">内容筹备中</p><p>活动通知与进展记录将陆续在此发布，欢迎通过<a href="/about">关于本站</a>页面提供线索或供稿。</p></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("news/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
