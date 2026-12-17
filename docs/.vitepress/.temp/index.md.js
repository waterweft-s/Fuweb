import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"符氏宗族文化资料库","titleTemplate":false,"description":"","frontmatter":{"layout":"home","title":"符氏宗族文化资料库","titleTemplate":false,"hero":{"name":"符氏","text":"宗族文化资料库","tagline":"收录符氏源流、世系字辈、先贤人物与家族文化资料，持续整理更新。","actions":[{"theme":"brand","text":"从源流读起","link":"/origin/"},{"theme":"alt","text":"了解本站","link":"/about"}]},"features":[{"title":"源流考略","details":"梳理符氏的得姓渊源、历史迁徙与各地支系分布。","link":"/origin/","linkText":"查看源流"},{"title":"世系字辈","details":"整理各支系世系脉络、字辈排行与谱牒资料。","link":"/genealogy/","linkText":"查看世系"},{"title":"先贤人物","details":"记录符氏历代先贤与各行各业有代表性的族人。","link":"/figures/","linkText":"查看人物"},{"title":"家族文化","details":"收录家训家规、宗祠建筑、礼俗传统与艺文著述。","link":"/culture/","linkText":"查看文化"}]},"headers":[],"relativePath":"index.md","filePath":"index.md","lastUpdated":1797502930000}');
const _sfc_main = { name: "index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
