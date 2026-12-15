/**
 * dsh-topup — 浏览器侧（client half）。
 *
 * 手写 `__ModuleLoader__` bundle（无构建步骤，与 dshmarket / dsh-usage-stats 同格式）。
 * 在侧边栏底部（设置按钮旁，即 `sidebar.footer.action` 槽位）注册一个「充值」按钮：
 *   左键 → 打开 DeepSeek 官方充值页
 *   右键 → 打开用量明细页
 *
 * 设计取舍：刻意 **不 require `@deepseek-ai/dsh-client-ui-primitives`**。
 * 0.1.7 把该包的图标命名从数字后缀（14/16）改成 Regular/Medium/Artwork，
 * 若干社区插件因引用旧图标名而在渲染时抛 "Element type is invalid" 导致整个界面消失。
 * 本插件只用原生 <button> 与侧边栏自身的 CSS 变量，从根上规避这一类兼容问题。
 */
window.__ModuleLoader__.load({
  id: 'dsh-topup',
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });

    var React = require('react');

    /** DeepSeek 官方充值页（由 3 个独立社区插件的源码交叉验证）。 */
    var TOPUP_URL = 'https://platform.deepseek.com/top_up';
    /** DeepSeek 官方用量明细页。 */
    var USAGE_URL = 'https://platform.deepseek.com/usage';

    var NS = 'dsh-topup';

    var zh = {
      action: '充值',
      rail: '充',
      tooltip: '打开 DeepSeek 官方充值页（右键：用量明细）',
    };
    var en = {
      action: 'Top up',
      rail: '¥',
      tooltip: 'Open the official DeepSeek top-up page (right-click: usage)',
    };
    var LANG = (typeof navigator !== 'undefined' && /^zh/i.test(navigator.language || '')) ? 'zh' : 'en';
    var DICT = { zh: zh, en: en };

    var CSS_ID = 'dsh-topup-style';
    var CSS = [
      '.dshTopup{flex:none;width:100%;height:38px;display:inline-flex;align-items:center;justify-content:center;',
      'gap:6px;padding:0 10px;margin:4px 0 0;overflow:hidden;white-space:nowrap;cursor:pointer;',
      'font-family:inherit;font-size:13px;font-weight:600;border-radius:10px;',
      'color:var(--dsw-alias-label-primary,#e6e6e6);',
      'background:var(--dsw-alias-interactive-bg-hover-solid,rgba(127,127,127,.10));',
      'border:1px solid var(--dsw-alias-border-secondary,rgba(127,127,127,.22));',
      'transition:background .15s ease,border-color .15s ease}',
      '.dshTopup:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.18));',
      'border-color:var(--dsw-alias-border-primary,rgba(127,127,127,.38))}',
      '.dshTopup:active{transform:translateY(1px)}',
      '.dshTopup:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#4f6ef7);outline-offset:1px}',
      /* 侧边栏折叠成 56px 窄条时的形态 */
      '.dshTopup--rail{width:38px;margin:4px auto 0;padding:0;font-size:13px}',
    ].join('');

    /** 注入一次样式；失败也不影响功能（按钮仍有可读文字）。 */
    function ensureStyle() {
      try {
        if (typeof document === 'undefined') return;
        if (document.getElementById(CSS_ID)) return;
        var el = document.createElement('style');
        el.id = CSS_ID;
        el.setAttribute('data-plugin', NS);
        el.textContent = CSS;
        (document.head || document.documentElement).appendChild(el);
      } catch (e) { /* 样式注入是增益项，不是必需项 */ }
    }

    /** 新标签页打开；noopener,noreferrer 防止回跳携带宿主会话。 */
    function openUrl(url) {
      try {
        window.open(url, '_blank', 'noopener,noreferrer');
      } catch (e) { /* 弹窗被拦时不抛错 */ }
    }

    /**
     * 槽位组件。宿主通过 `sidebar.footer.action` 传入 `wide`（是否宽栏），
     * 声明了 locale 后槽位运行时还会绑定 `t`。
     */
    function TopUpAction(props) {
      var wide = !(props && props.wide === false);
      var t = (props && typeof props.t === 'function')
        ? props.t
        : function (key) { return (DICT[LANG][key] || key); };
      ensureStyle();
      return React.createElement('button', {
        type: 'button',
        className: 'dshTopup' + (wide ? '' : ' dshTopup--rail'),
        title: t('tooltip'),
        'aria-label': t('tooltip'),
        onClick: function () { openUrl(TOPUP_URL); },
        onContextMenu: function (event) {
          event.preventDefault();
          openUrl(USAGE_URL);
        },
      }, wide ? t('action') : t('rail'));
    }

    /** 运行时依赖：slots 提供槽位注册，locale 提供词条注册。 */
    var inject = ['slots', 'locale'];

    function apply(ctx) {
      ctx.effect(function () {
        try { ctx.locale.register(NS, { zh: zh, en: en }); } catch (e) { /* 词条重复注册时不致命 */ }
      }, 'dsh-topup: dictionaries');

      ctx.slots.inject('sidebar.footer.action', function () {
        return ctx.slots.register({
          name: 'sidebar.footer.action',
          id: 'dsh-topup',
          locale: NS,
          order: 20, // 排在 usage-stats（order 10）之后，紧邻余额显示
          label: function () { return DICT[LANG].action; },
        }, TopUpAction);
      });
    }

    exports.apply = apply;
    exports.inject = inject;
    exports.TopUpAction = TopUpAction;
    exports.TOPUP_URL = TOPUP_URL;
    exports.USAGE_URL = USAGE_URL;
    return module.exports;
  },
});
