/**
 * Collapsible model picker for the composer model slot.
 *
 * Every provider is one collapsible group: clicking or pressing a provider
 * header expands exactly that provider's callable models and folds the rest, so
 * a long catalog stays navigable. Besides the pointer path the picker keeps the
 * keyboard and screen-reader contract of the shipped control: a search box over
 * all groups, arrow-key movement between rows, Escape / Shift+Tab stepping back
 * out, and the selected model's reasoning levels.
 */
window.__ModuleLoader__.load({
  id: '@leomessi/dsh-model-tree',
  factory(require, module, exports) {
    const CSS = "/* Collapsible model picker: standalone copy of the composer model menu styles. */\n.htuFrW_root{min-width:0;position:relative}.htuFrW_trigger{anchor-name:var(--dsh-model-anchor);border-radius:var(--dsw-radius-sm);min-width:0;max-width:360px;height:28px;color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:none;outline:none;align-items:center;gap:4px;padding:0 4px 0 8px;font-size:13px;font-weight:400;line-height:20px;display:flex}@media (hover:hover){.htuFrW_trigger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}}.htuFrW_trigger:focus-visible:not([data-selection-focus]){box-shadow:0 0 0 2px var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary))}.htuFrW_trigger:disabled{color:var(--dsw-alias-label-dimmed);cursor:default}.htuFrW_triggerLabel{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.htuFrW_triggerEffort{text-overflow:ellipsis;white-space:nowrap;min-width:0;color:var(--dsw-alias-label-caption);flex-shrink:1000;overflow:hidden}.htuFrW_triggerIcon{display:var(--dsh-composer-model-icon-display,none);flex:none}.htuFrW_triggerLabel,.htuFrW_triggerEffort{display:var(--dsh-composer-model-text-display,block)}.htuFrW_chevron{color:var(--dsw-alias-label-caption);flex:none;transition:transform .12s}.htuFrW_chevronOpen{transform:rotate(180deg)}.htuFrW_menu{box-sizing:border-box;position-anchor:var(--dsh-model-anchor);top:max(12px, var(--dsh-frame-overlay-top,12px));left:12px;right:anchor(right);bottom:calc(anchor(top) + 8px);z-index:1100;--dsw-elevation-stroke-color:var(--dsw-alias-border-l1);width:fit-content;min-width:min(240px,100vw - 24px);max-width:min(420px,100vw - 24px);height:fit-content;max-height:min(360px,100dvh - 96px);box-shadow:var(--dsw-elevation-prominent);color:var(--dsw-alias-label-primary);--dsh-scrollbar-thumb:var(--dsw-alias-scrollbar-bg-l2);--dsh-scrollbar-thumb-hover:var(--dsw-alias-scrollbar-hover-l2);border:0;flex-direction:column;place-self:safe end;margin:0;padding:4px;display:flex;position:fixed;overflow:hidden}.htuFrW_status,.htuFrW_empty{color:var(--dsw-alias-label-tertiary);padding:8px;font-size:12px;line-height:18px}.htuFrW_error,.htuFrW_warning{border-radius:var(--dsw-radius-md);background:var(--dsw-alias-interactive-bg-hover-danger);color:var(--dsw-alias-state-error-primary);justify-content:space-between;align-items:flex-start;gap:6px;margin-bottom:3px;padding:6px 7px;font-size:11px;line-height:16px;display:flex}.htuFrW_warning{background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-state-warn-label)}.htuFrW_retry{color:inherit;font:inherit;cursor:pointer;background:0 0;border:none;flex:none;padding:0;font-weight:600}.htuFrW_searchRow{flex-shrink:0;margin:2px 0 3px;position:relative}.htuFrW_searchRow .htuFrW_search{border-radius:var(--dsw-radius-md);background:0 0;border:0 solid #0000;height:auto;padding:5px 7px;display:flex}.htuFrW_searchRow .htuFrW_searchWithQuery{padding-right:34px}.htuFrW_searchClear{corner-shape:round;width:24px;height:24px;color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:none;border-radius:50%;justify-content:center;align-items:center;padding:0;display:inline-flex;position:absolute;top:50%;right:4px;transform:translateY(-50%)}.htuFrW_searchClear:focus-visible{background:var(--dsw-alias-interactive-bg-hover);outline:none}@media (hover:hover){.htuFrW_searchClear:hover{background:var(--dsw-alias-interactive-bg-hover);outline:none}}.htuFrW_searchRow .htuFrW_search:focus-within{border-color:#0000}.htuFrW_searchRow .htuFrW_search input{padding:0;font-size:12px;line-height:normal}@media (pointer:coarse){.htuFrW_searchRow .htuFrW_search input{font-size:16px}}.htuFrW_searchRow .htuFrW_search input::placeholder{color:var(--dsw-alias-label-caption)}.htuFrW_groups:not([hidden]){min-height:0;overflow:hidden auto}.htuFrW_option{box-sizing:border-box;border-radius:var(--dsw-radius-md);width:auto;min-width:100%;min-height:34px;color:inherit;text-align:left;cursor:pointer;background:0 0;border:none;outline:none;align-items:center;gap:6px;padding:5px 7px;display:flex}.htuFrW_option:focus-visible,.htuFrW_optionActive:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}.htuFrW_modelOption{max-width:100%}@media (hover:hover){.htuFrW_option:not(.htuFrW_modelOption):hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}}.htuFrW_selected{background:0 0}.htuFrW_option:disabled{color:var(--dsw-alias-label-dimmed);cursor:default}.htuFrW_optionCopy{flex-direction:column;flex:1;min-width:0;display:flex}.htuFrW_modelName{color:inherit;text-overflow:ellipsis;white-space:nowrap;font-size:13px;font-weight:400;line-height:18px;overflow:hidden}.htuFrW_badgedName{vertical-align:baseline;white-space:nowrap;align-items:center;gap:4px;max-width:100%;display:inline-flex}.htuFrW_badgedNameText{text-overflow:ellipsis;min-width:0;overflow:hidden}.htuFrW_badge{flex:none}.htuFrW_check{color:var(--dsw-alias-label-primary);flex:0 0 14px;place-items:center;display:grid}.htuFrW_check svg{width:14px;height:14px}.htuFrW_cell{box-sizing:border-box;border-radius:var(--dsw-radius-md);width:auto;min-width:100%;height:34px;color:var(--dsw-alias-label-primary);cursor:pointer;text-align:left;background:0 0;border:none;outline:none;align-items:center;gap:6px;padding:0 8px;font-size:13px;line-height:20px;display:flex}.htuFrW_cell:focus-visible{background:var(--dsw-alias-interactive-bg-hover)}@media (hover:hover){.htuFrW_cell:hover{background:var(--dsw-alias-interactive-bg-hover)}}.htuFrW_cellLabel{white-space:nowrap;flex:none}.htuFrW_cellValue{text-overflow:ellipsis;white-space:nowrap;text-align:right;min-width:0;color:var(--dsw-alias-label-tertiary);flex:auto;overflow:hidden}.htuFrW_cellChevron{width:12px;height:12px;color:var(--dsw-alias-menu-icon);flex:none}\n\n/* ---- Collapsible provider groups appended by dsh-model-tree ---- */\n.htuFrW_root:has(.mt-anchor){anchor-name:var(--dsh-model-tree-anchor)}\n.mt-menu{position-anchor:var(--dsh-model-tree-anchor);max-height:min(420px,100dvh - 96px)}\n.mt-groups{list-style:none;margin:0;padding:0;display:block;min-height:0;overflow:hidden auto}\n.mt-group{display:flex;flex-direction:column;margin:0 0 2px;padding:0}\n.mt-groupHead{box-sizing:border-box;width:auto;min-width:100%;min-height:34px;color:inherit;text-align:left;cursor:pointer;background:0 0;border:none;outline:none;align-items:center;gap:6px;padding:5px 7px;border-radius:var(--dsw-radius-md);display:flex}\n.mt-groupHead:focus-visible{background:var(--dsw-alias-interactive-bg-hover)}\n@media (hover:hover){.mt-groupHead:hover{background:var(--dsw-alias-interactive-bg-hover)}}\n.mt-chevron{width:14px;height:14px;color:var(--dsw-alias-menu-icon);flex:none;transition:transform .12s}\n.mt-groupOpen>.mt-groupHead>.mt-chevron{transform:rotate(90deg)}\n.mt-groupName{flex:1;min-width:0;text-overflow:ellipsis;white-space:nowrap;overflow:hidden;font-size:13px;font-weight:500;line-height:18px}\n.mt-groupCurrent{flex:0 1 auto;min-width:0;max-width:45%;text-overflow:ellipsis;white-space:nowrap;font-size:12px;line-height:18px;overflow:hidden;color:var(--dsw-alias-label-caption)}\n.mt-count{flex:none;min-width:20px;text-align:center;padding:0 6px;border-radius:999px;background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:18px}\n.mt-badge{flex:none}\n.mt-groupBody{display:flex;flex-direction:column;gap:1px;padding:2px 0 6px}\n.mt-body{margin:0;padding:0 0 0 10px;border-left:1px solid var(--dsw-alias-border-l1)}\n.mt-option{box-sizing:border-box;border-radius:var(--dsw-radius-md);width:auto;min-width:100%;min-height:32px;color:inherit;text-align:left;cursor:pointer;background:0 0;border:none;outline:none;align-items:center;gap:6px;padding:4px 7px;display:flex;font-size:13px;font-weight:400;line-height:18px}\n.mt-option:focus-visible,.mt-option[data-active]{background:var(--dsw-alias-interactive-bg-hover)}\n@media (hover:hover){.mt-option:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}}\n.mt-option:disabled{color:var(--dsw-alias-label-dimmed);cursor:default}\n.mt-optionName{flex:1;min-width:0;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}\n.mt-check{flex:0 0 14px;display:grid;place-items:center;color:var(--dsw-alias-label-primary)}\n.mt-check svg{width:14px;height:14px}\n.mt-empty{color:var(--dsw-alias-label-tertiary);padding:8px;font-size:12px;line-height:18px}\n.mt-anchor{display:none}\n/* Collapsible provider groups (dsh-model-tree). */\n.mt-menu>.htuFrW_menuPanel>*, .mt-menu{scrollbar-width:thin}\n.mt-menu{flex-direction:column;overflow:hidden auto;gap:0}\n.mt-menu [hidden]{display:none!important}\n.mt-hint{color:var(--dsw-alias-label-caption);padding:0 7px 4px;font-size:11px;line-height:16px}\n.mt-link{background:none;border:none;padding:2px 6px;border-radius:var(--dsw-radius-sm);color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;cursor:pointer}\n.mt-link:hover{background:var(--dsw-alias-interactive-bg-hover)}\n.mt-toast{margin:4px 0 0;padding:6px 8px;border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-label-secondary);font-size:12px;line-height:17px}\n@keyframes dsh-mt-spin{to{transform:rotate(360deg)}}\n.mt-groupBody>.mt-groupHead{margin-left:8px}\n\n";

    /* Plugin CSS is injected by the browser half, the same way the shipped
       picker ships its module stylesheet. */
    const CSS_MARK = 'modelTree/ModelTree.css';
    if (typeof document !== 'undefined' && document.querySelector(`style[data-plugin-css=${JSON.stringify(CSS_MARK)}]`) === null) {
      const tag = document.createElement('style');
      tag.dataset.plugin = 'dsh-model-tree';
      tag.dataset.pluginCss = CSS_MARK;
      tag.textContent = CSS;
      document.head.appendChild(tag);
    }

    const React = require('react');
    const h = React.createElement;
    const createPortal = require('react-dom').createPortal;

    /* Same key namespace as the shipped model picker so shared keys
       (provider.account, menu.model, empty.models, …) resolve from one place. */
    const NS = 'model';

    const DICT = {
      zh: {
        'groups.hint': '点开平台即可看到该平台可调用的全部模型',
        'groups.toggle': '{name}，{count} 个模型，{state}',
        'groups.expand': '展开',
        'groups.collapse': '折叠',
        'groups.current': '当前 {model}',
        'groups.aria': '按平台分组的模型',
        'groups.empty': '该平台暂无可用模型',
        'groups.badge': '{count} 个',
        'search.label': '过滤模型',
        'provider.account': 'DeepSeek 账号',
        'trigger.fallback': '请选择模型',
        'trigger.loading': '正在加载模型…',
        'trigger.selectAria': '请选择模型',
        'trigger.aria': '选择模型，当前 {model}',
        'trigger.ariaEffort': '选择模型，当前 {model}，推理等级 {effort}',
        'menu.aria': '模型与推理等级',
        'menu.model': '模型',
        'menu.effort': '推理等级',
        'effort.providerDefault': 'Default',
        'status.loading': '正在刷新模型列表…',
        'error.action': '模型操作失败：{message}',
        'error.sessionInUse': '当前会话已被占用，可能是其他正在运行的 DSH 导致的（如其他 dsh web、桌面端），请退出其他正在运行的 DSH 后重试。',
        'action.reload': '重新加载',
        'warning.groupLoad': '{name} 加载失败：{message}',
        'retry': '重试',
        'search.placeholder': '搜索模型…',
        'search.clear': '清除搜索',
        'search.empty': '没有匹配的模型。',
        'empty.models': '暂无可用模型',
        'empty.efforts': '当前模型未提供推理等级。',
      },
      en: {
        'groups.hint': 'Open a provider to see every model it offers',
        'groups.toggle': '{name}, {count} models, {state}',
        'groups.expand': 'expand',
        'groups.collapse': 'collapse',
        'groups.current': 'current {model}',
        'groups.aria': 'Models grouped by provider',
        'groups.empty': 'This provider offers no models',
        'groups.badge': '{count}',
        'search.label': 'Filter models',
        'provider.account': 'DeepSeek Account',
        'trigger.fallback': 'Select model',
        'trigger.loading': 'Loading models…',
        'trigger.selectAria': 'Select a model',
        'trigger.aria': 'Select model, current {model}',
        'trigger.ariaEffort': 'Select model, current {model}, effort {effort}',
        'menu.aria': 'Model and reasoning effort',
        'menu.model': 'Model',
        'menu.effort': 'Reasoning effort',
        'effort.providerDefault': 'Default',
        'status.loading': 'Refreshing models…',
        'error.action': 'Model action failed: {message}',
        'error.sessionInUse': 'This session is already in use, possibly by another running DSH instance. Quit the other DSH and retry.',
        'action.reload': 'Reload',
        'warning.groupLoad': '{name} failed to load: {message}',
        'retry': 'Retry',
        'search.placeholder': 'Search models…',
        'search.clear': 'Clear search',
        'search.empty': 'No matching models.',
        'empty.models': 'No models available',
        'empty.efforts': 'This model exposes no reasoning levels.',
      },
      ja: {
        'groups.hint': 'プロバイダーを開くと、そのすべてのモデルが表示されます',
        'groups.toggle': '{name}、{count} 個のモデル、{state}',
        'groups.expand': '展開',
        'groups.collapse': '折りたたむ',
        'groups.current': '現在 {model}',
        'groups.aria': 'プロバイダー別のモデル',
        'groups.empty': 'このプロバイダーにモデルはありません',
        'groups.badge': '{count}',
        'search.label': 'モデルを絞り込む',
        'provider.account': 'DeepSeek アカウント',
        'trigger.fallback': 'モデルを選択',
        'trigger.loading': 'モデルを読み込み中…',
        'trigger.selectAria': 'モデルを選択',
        'trigger.aria': 'モデルを選択，現在 {model}',
        'trigger.ariaEffort': 'モデルを選択，現在 {model}，推論レベル {effort}',
        'menu.aria': 'モデルと推論レベル',
        'menu.model': 'モデル',
        'menu.effort': '推論レベル',
        'effort.providerDefault': 'デフォルト',
        'status.loading': 'モデル一覧を更新中…',
        'error.action': 'モデル操作に失敗しました：{message}',
        'error.sessionInUse': 'このセッションは使用中です。別の DSH（別の dsh web やデスクトップ版など）を終了してから再試行してください。',
        'action.reload': '再読み込み',
        'warning.groupLoad': '{name} の読み込みに失敗しました：{message}',
        'retry': '再試行',
        'search.placeholder': 'モデルを検索…',
        'search.clear': '検索をクリア',
        'search.empty': '一致するモデルはありません。',
        'empty.models': '利用できるモデルがありません',
        'empty.efforts': 'このモデルは推論レベルを提供していません。',
      },
    };

    const ICONS = {
      chevron: 'M6 9l6 6 6-6',
      chevronRight: 'M9 6l6 6-6 6',
      check: 'M5 12.5l4.5 4.5L19 7.5',
      close: 'M6 6l12 12M18 6L6 18',
      layers: 'M12 3l9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5',
      search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 4 4',
    };

    function Icon({ name, className, size = 16 }) {
      return h('svg', {
        className,
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
      }, h('path', { d: ICONS[name] }));
    }

    function Spinner() {
      return h('span', {
        'aria-hidden': true,
        style: {
          display: 'inline-block', width: 10, height: 10, borderRadius: '50%',
          border: '1.5px solid currentColor', borderTopColor: 'transparent',
          verticalAlign: '-1px', animation: 'dsh-mt-spin .8s linear infinite',
        },
      });
    }

    const cssEscape = (value) => {
      if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') return CSS.escape(value);
      return String(value).replace(/["\\]/g, (ch) => `\\${ch}`);
    };

    /* Child slots are declared on this entry; the renderer hands occupants the
       standard renderSlot prop. Absence simply renders nothing. */
    const childSlot = (props, key, owner, options) => (typeof props.renderSlot === 'function'
      ? props.renderSlot(key, owner, options)
      : null);

    const template = (text, params) => String(text).replace(/\{(\w+)\}/g, (all, key) => (key in params ? String(params[key]) : all));

    function orderProviders(groups) {
      const rank = (id) => (id === 'deepseek-account' ? 0 : id === 'deepseek-official' ? 1 : 2);
      return groups.map((group, index) => ({ group, index }))
        .sort((left, right) => rank(left.group.id) - rank(right.group.id) || left.index - right.index)
        .map((entry) => entry.group);
    }

    function rankNames(models, query) {
      if (!query) return models;
      const needle = query.toLowerCase();
      const score = (name) => {
        const text = String(name).toLowerCase();
        if (text.startsWith(needle)) return 0;
        if (text.includes(needle)) return 1;
        let at = 0;
        for (const ch of needle) {
          at = text.indexOf(ch, at);
          if (at < 0) return -1;
          at += 1;
        }
        return 2;
      };
      return models
        .map((model, index) => ({ model, index, rank: score(model.name) }))
        .filter((entry) => entry.rank >= 0)
        .sort((left, right) => left.rank - right.rank || left.index - right.index)
        .map((entry) => entry.model);
    }

    /* A reasoning level may arrive as a bare id or as an { id, name } entry. */
    const levelEffortId = (level) => (typeof level === 'string' ? level : level.id);

    function selectionFor(handle, group, model) {
      const current = handle.getSnapshot().current;
      const same = current !== null && current !== undefined && current.provider === group.id && current.model === model.id;
      const effort = same && current.reasoningEffort !== undefined ? current.reasoningEffort : model.reasoning?.defaultEffort;
      return { provider: group.id, model: model.id, ...(effort === undefined ? {} : { reasoningEffort: effort }) };
    }

    /* Registration format for this slot: a slot-hook component. The renderer
       turns each hook source into a prop: directory(selector) yields this
       Session's ModelDirectory handle (observable store), and load / select
       are actions that return { ok, ... } results. */
    function ModelTreePicker(props) {
      const directory = props.useDirectory((handle) => handle);
      const load = props.useLoad((fetch) => fetch);
      const select = props.useSelect((submit) => submit);
      const resolveText = props.useResolveText((text) => text);
      return h(ModelTreeHost, { ...props, directory, load, select, resolveText });
    }

    function ModelTreeHost(props) {
      const { locked, directory, load, select, resolveText, t, sessionId } = props;
      /* The directory hook prop returns this Session's ModelDirectory handle;
         its store is the observable snapshot. The handle is read once per
         render but the subscription must be stable, or every render tears it
         down and resubscribes. */
      const handle = directory();
      const store = handle;
      const subscribe = React.useCallback((listener) => store.subscribe(listener), [store]);
      const getSnapshot = React.useCallback(() => store.getSnapshot(), [store]);
      const state = React.useSyncExternalStore(subscribe, getSnapshot);
      const [open, setOpen] = React.useState(false);
      const [pane, setPane] = React.useState('root');
      const [query, setQuery] = React.useState('');
      /* null means nothing has been folded by hand in this visit. */
      const [manualOpen, setManualOpen] = React.useState(null);
      const [pinnedFold, setPinnedFold] = React.useState(null);
      const [selectionFocus, setSelectionFocus] = React.useState(false);
      const [toast, setToast] = React.useState(null);
      const lastAction = React.useRef('load');
      const toastSeq = React.useRef(0);
      const rootRef = React.useRef(null);
      const triggerRef = React.useRef(null);
      const menuRef = React.useRef(null);
      const searchRef = React.useRef(null);
      const listRef = React.useRef(null);
      const pendingFocus = React.useRef(null);
      const id = React.useId();
      const uid = id.replace(/[^a-zA-Z0-9_-]/g, '');
      const anchorStyle = { '--dsh-model-tree-anchor': `--dsh-mt-${uid}` };
      const narrow = typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 720
        : false;

      const groups = React.useMemo(() => orderProviders(state.groups).map((group) => ({
        ...group,
        provider: { id: group.id, name: group.id === 'deepseek-account' ? t('provider.account') : group.name },
      })), [state.groups, t]);

      const searching = query.trim() !== '';
      const filteredGroups = React.useMemo(() => groups
        .map((group) => ({ ...group, matches: rankNames(group.models, searching ? query.trim() : '') }))
        .filter((group) => group.matches.length > 0), [groups, query, searching]);
      const totalModels = React.useMemo(() => groups.reduce((sum, group) => sum + group.models.length, 0), [groups]);

      const currentChoice = React.useMemo(() => {
        if (!state.current) return undefined;
        for (const group of groups) {
          for (const model of group.models) {
            if (group.id === state.current.provider && model.id === state.current.model) return { group, model };
          }
        }
        return undefined;
      }, [groups, state.current]);
      const currentGroup = currentChoice?.group;

      /* Arriving at the model pane opens the provider already in use, so the
         catalog opens as a level-1 list of providers with one level-2 list.
         That open provider is derived here rather than copied into state: a
         copy would need an extra commit before it showed, and would fight the
         reader's own fold the next time the pane opens. manualOpen takes over
         as soon as a provider head is used, and an explicit fold of the
         provider in use (pinnedFold) leaves every provider closed until the
         reader opens one. */
      const seedId = state.current === null || state.current === undefined ? null : state.current.provider;

      const isGroupOpen = (groupId) => {
        if (searching) return true;
        if (manualOpen !== null) return manualOpen === groupId;
        return groupId === seedId && pinnedFold !== groupId;
      };

      const modelRows = React.useMemo(() => {
        const rows = [];
        for (const group of searching ? filteredGroups : groups) {
          if (!searching && !isGroupOpen(group.id)) continue;
          for (const model of searching ? group.matches : group.models) rows.push({ key: `m:${group.id}/${model.id}`, group, model });
        }
        return rows;
      }, [groups, filteredGroups, searching, manualOpen, seedId, pinnedFold]);

      /* Keyboard highlight lives in a mutable ref: the row list is a different
         array on every render, so a stored index would be read as a row index
         against a changed list. */
      const highlight = React.useRef(null);
      const highlighted = (() => {
        const keys = modelRows.map((row) => row.key);
        const key = highlight.current;
        if (keys.length === 0) return null;
        if (key !== null && keys.includes(key)) return key;
        const current = modelRows.find((row) => state.current && row.group.id === state.current.provider && row.model.id === state.current.model);
        return current ? current.key : keys[0];
      })();

      const reasoning = currentChoice?.model.reasoning;
      const effectiveEffort = state.current?.reasoningEffort ?? reasoning?.defaultEffort;
      const effortLabel = currentChoice === undefined
        ? undefined
        : reasoning === undefined
          ? state.retainedEffort
          : effectiveEffort === undefined
            ? t('effort.providerDefault')
            : reasoning.efforts.find((level) => levelEffortId(level) === effectiveEffort)?.name ?? effectiveEffort;
      const effortChoices = React.useMemo(() => (reasoning === undefined ? [] : [
        ...(reasoning.defaultEffort === undefined ? [{ key: 'provider-default', effort: undefined, label: t('effort.providerDefault') }] : []),
        ...reasoning.efforts.map((level) => ({ key: `effort:${levelEffortId(level)}`, effort: levelEffortId(level), label: level.name })),
      ]), [reasoning, t]);
      const pending = state.pending;
      const busy = pending !== null;

      /* A seat without a bound Session renders the trigger alone; load and
         select are no-ops there. */
      const selectModel = (selection) => (sessionId === undefined || sessionId === null
        ? Promise.resolve(undefined)
        : select(sessionId, selection));

      const reload = React.useCallback(() => {
        lastAction.current = 'load';
        load(sessionId);
      }, [load, sessionId]);

      /* One expanded provider at a time keeps the folded list short. */
      const toggleGroup = React.useCallback((groupId) => {
        const folded = isGroupOpen(groupId);
        setManualOpen(folded ? null : groupId);
        setPinnedFold(folded ? groupId : null);
      }, [isGroupOpen, pinnedFold, seedId]);

      React.useEffect(() => {
        if (toast === null) return undefined;
        const timer = setTimeout(() => setToast(null), 7000);
        return () => clearTimeout(timer);
      }, [toast]);

      React.useEffect(() => {
        if (!open) return undefined;
        const onOutside = (event) => {
          if (rootRef.current?.contains(event.target)) return;
          if (menuRef.current?.contains(event.target)) return;
          setOpen(false);
          setPane('root');
        };
        document.addEventListener('mousedown', onOutside);
        return () => document.removeEventListener('mousedown', onOutside);
      }, [open]);

      React.useEffect(() => {
        if (!open) return;
        const target = pendingFocus.current;
        pendingFocus.current = null;
        if (target === 'search' || target === 'model') {
          if (!narrow) searchRef.current?.focus({ preventScroll: true });
          return;
        }
        if (target === 'menu') {
          const cells = menuRef.current ? Array.from(menuRef.current.querySelectorAll('button[role="menuitem"]:not([disabled])')) : [];
          const currentCell = cells.find((cell) => cell.getAttribute('aria-checked') === 'true');
          (currentCell ?? cells[0] ?? triggerRef.current)?.focus();
        }
      }, [open, pane, narrow]);

      React.useEffect(() => {
        if (!open || pane !== 'model' || !searching) return;
        const element = listRef.current?.querySelector(`[data-row-key="${cssEscape(highlighted ?? '')}"]`);
        if (element && typeof element.scrollIntoView === 'function') element.scrollIntoView({ block: 'nearest' });
      }, [open, pane, searching, highlighted]);

      /* The model seat belongs to a bound Session; the composer hides it without one. */
      if (handle === undefined || handle.getSnapshot() === undefined) return null;

      const close = (restoreFocus = false) => {
        setOpen(false);
        setPane('root');
        if (restoreFocus) {
          const target = triggerRef.current;
          queueMicrotask(() => target?.focus());
        }
      };

      const show = () => {
        setSelectionFocus(false);
        triggerRef.current?.focus();
        setQuery('');
        highlight.current = null;
        setPane(currentChoice === undefined ? 'model' : 'root');
        pendingFocus.current = 'search';
        setOpen(true);
        if (state.status !== 'loading') reload();
      };

      /* A fresh visit to the model pane starts from the provider in use again,
         the same way reopening the menu does. */
      const drill = (next) => {
        setQuery('');
        highlight.current = null;
        pendingFocus.current = next;
        if (next === 'model') setManualOpen(null);
        setPinnedFold(null);
        setPane(next);
      };

      const back = (from) => {
        pendingFocus.current = from;
        setPane('root');
      };

      const changeQuery = (next) => {
        setQuery(next);
        highlight.current = null;
      };

      const settle = (result) => {
        if (result === undefined) return;
        if (result.ok) {
          if (rootRef.current !== null) {
            setSelectionFocus(true);
            close(true);
          }
          return;
        }
        const { error } = result;
        toastSeq.current += 1;
        setToast({
          seq: toastSeq.current,
          text: error.code === 'session/writer-held'
            ? t('error.sessionInUse')
            : t('error.action', { message: error.message || error.code }),
        });
      };

      const submit = (selection) => {
        lastAction.current = 'select';
        setSelectionFocus(true);
        triggerRef.current?.focus();
        selectModel(selection).then(settle);
      };

      const choose = (group, model) => {
        if (busy) return;
        if (state.current && state.current.provider === group.id && state.current.model === model.id) {
          settle({ ok: true });
          return;
        }
        submit(selectionFor(handle, group, model));
      };

      const chooseEffort = (effort) => {
        if (!state.current) return;
        if (effectiveEffort === effort) {
          settle({ ok: true });
          return;
        }
        submit({ provider: state.current.provider, model: state.current.model, ...(effort === undefined ? {} : { reasoningEffort: effort }) });
      };

      const moveActive = (offset) => {
        if (modelRows.length === 0) return;
        const at = modelRows.findIndex((row) => row.key === highlighted);
        const next = modelRows[(at < 0 ? (offset > 0 ? 0 : modelRows.length - 1) : at + offset + modelRows.length) % modelRows.length];
        highlight.current = next.key;
        const element = listRef.current?.querySelector(`[data-row-key="${cssEscape(next.key)}"]`);
        if (typeof element?.focus === 'function') element.focus({ preventScroll: true });
      };

      const onKeyDown = (event) => {
        if (event.nativeEvent && event.nativeEvent.isComposing) return;
        if (event.key === 'Escape' && open) {
          event.preventDefault();
          if (pane !== 'root' && currentChoice !== undefined) back(pane);
          else close(true);
          return;
        }
        if (!open) return;
        if (pane === 'model' && searching && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
          event.preventDefault();
          moveActive(event.key === 'ArrowDown' ? 1 : -1);
          return;
        }
        if (pane === 'model' && searching && event.target instanceof HTMLInputElement && (event.key === 'Enter' || (event.key === 'Tab' && !event.shiftKey))) {
          if (event.key === 'Tab' && modelRows.length === 0) return;
          event.preventDefault();
          const row = modelRows.find((entry) => entry.key === highlighted);
          if (row !== undefined) choose(row.group, row.model);
          return;
        }
        if (event.key === 'Tab') {
          if (event.shiftKey) {
            event.preventDefault();
            if (pane !== 'root' && currentChoice !== undefined) back(pane);
            else close(true);
            return;
          }
          const focused = document.activeElement;
          if (focused instanceof HTMLButtonElement && menuRef.current?.contains(focused)) {
            event.preventDefault();
            focused.click();
            return;
          }
          if (focused !== triggerRef.current) return;
          event.preventDefault();
          pendingFocus.current = 'menu';
          return;
        }
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          if (pane === 'model' && !searching) return;
          event.preventDefault();
          const items = Array.from(menuRef.current?.querySelectorAll('button[role="menuitem"]:not([disabled])') ?? []);
          if (items.length === 0) return;
          const at = items.findIndex((item) => item === document.activeElement);
          const next = items[at < 0 ? (event.key === 'ArrowDown' ? 0 : items.length - 1) : (at + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length];
          if (next) next.focus();
        }
      };

      const onBlur = (event) => {
        const next = event.relatedTarget;
        if (next instanceof Node && (rootRef.current?.contains(next) || menuRef.current?.contains(next))) return;
        close();
      };

      const renderLabel = (group, model, placement, selected) => h('span', {
        'data-provider-id': group.id,
        'data-model-id': model.id,
      }, childSlot(props, 'conversation.input.model.label', {
        provider: group.provider, model, placement, selected,
      }, { fallback: model.name }));

      const waiting = currentChoice === undefined && state.status === 'loading';
      const triggerText = waiting ? t('trigger.loading') : currentChoice === undefined ? t('trigger.fallback') : renderLabel(currentChoice.group, currentChoice.model, 'trigger', true);
      const triggerAria = waiting
        ? t('trigger.loading')
        : currentChoice === undefined
          ? t('trigger.selectAria')
          : effortLabel === undefined
            ? t('trigger.aria', { model: currentChoice.model.name })
            : t('trigger.ariaEffort', { model: currentChoice.model.name, effort: effortLabel });

      const renderGroup = (group, matches) => {
        const isOpen = searching || isGroupOpen(group.id);
        const shown = searching ? matches : group.models;
        const count = searching ? matches.length : group.models.length;
        const usingCurrent = currentGroup !== undefined && currentGroup.id === group.id;
        return h('div', { key: group.id, className: `mt-group${isOpen ? ' mt-groupOpen' : ''}` }, [
          h('button', {
            key: 'head',
            type: 'button',
            role: 'menuitem',
            className: 'mt-groupHead',
            'aria-expanded': isOpen,
            'aria-controls': `${id}-body-${group.id}`,
            title: template(t('groups.toggle'), {
              name: group.provider.name,
              count,
              state: isOpen ? t('groups.collapse') : t('groups.expand'),
            }),
            onClick: () => {
              if (searching) {
                changeQuery('');
                setManualOpen(group.id);
                setPinnedFold(null);
                return;
              }
              toggleGroup(group.id);
            },
          }, [
            h(Icon, { key: 'c', name: 'chevronRight', className: 'mt-chevron' }),
            h('span', { key: 'n', className: 'mt-groupName' }, group.provider.name),
            group.badge ? h('span', { key: 'b', className: 'mt-badge' }, resolveText(group.badge.text)) : null,
            usingCurrent && currentChoice !== undefined
              ? h('span', { key: 'x', className: 'mt-groupCurrent' }, template(t('groups.current'), { model: currentChoice.model.name }))
              : null,
            h('span', { key: 'k', className: 'mt-count' }, template(t('groups.badge'), { count })),
          ]),
          h('div', {
            key: 'body',
            id: `${id}-body-${group.id}`,
            className: 'mt-groupBody',
            role: 'group',
            'aria-label': group.provider.name,
            hidden: !isOpen,
          }, shown.length === 0 ? h('div', { className: 'mt-empty' }, t('groups.empty')) : shown.map((model) => {
            const key = `m:${group.id}/${model.id}`;
            const selected = Boolean(state.current && state.current.provider === group.id && state.current.model === model.id);
            const isPending = pending !== null && pending.provider === group.id && pending.model === model.id;
            return h('button', {
              key: model.id,
              type: 'button',
              role: 'menuitemradio',
              'aria-checked': selected,
              'data-row-key': key,
              'data-active': searching && key === highlighted ? '' : undefined,
              className: 'mt-option',
              disabled: busy,
              title: model.name,
              onMouseMove: () => {
                if (searching) highlight.current = key;
              },
              onFocus: () => {
                if (searching) highlight.current = key;
              },
              onClick: () => choose(group, model),
            }, [
              h('span', { key: 'n', className: 'mt-optionName' }, renderLabel(group, model, 'option', selected)),
              h('span', { key: 'k', className: 'mt-check' }, isPending
                ? h(Spinner)
                : selected ? h(Icon, { name: 'check', size: 14 }) : null),
            ]);
          })),
        ]);
      };

      const rootPane = [
        h('button', {
          key: 'model',
          type: 'button',
          role: 'menuitem',
          className: 'htuFrW_cell',
          onClick: () => drill('model'),
        }, [
          h('span', { key: 'l', className: 'htuFrW_cellLabel' }, t('menu.model')),
          h('span', { key: 'v', className: 'htuFrW_cellValue', style: { display: 'block' } }, currentChoice === undefined ? triggerText : renderLabel(currentChoice.group, currentChoice.model, 'menu', true)),
          h(Icon, { key: 'c', name: 'chevronRight', className: 'htuFrW_cellChevron' }),
        ]),
        reasoning !== undefined && h('button', {
          key: 'effort',
          type: 'button',
          role: 'menuitem',
          className: 'htuFrW_cell',
          onClick: () => drill('effort'),
        }, [
          h('span', { key: 'l', className: 'htuFrW_cellLabel' }, t('menu.effort')),
          h('span', { key: 'v', className: 'htuFrW_cellValue', style: { display: 'block' } }, effortLabel),
          h(Icon, { key: 'c', name: 'chevronRight', className: 'htuFrW_cellChevron' }),
        ]),
        h('div', { key: 'slot', className: 'mt-options', style: { display: 'flex', flexDirection: 'column' } }, childSlot(props, 'conversation.input.model.options', {
          locked: locked || busy,
          dismiss: () => close(true),
          reportFailure: (message) => {
            toastSeq.current += 1;
            setToast({ seq: toastSeq.current, text: message });
          },
        })),
      ];

      const modelPane = [
        h('div', { key: 'search', className: 'htuFrW_searchRow' }, [
          h('div', { key: 'i', className: `htuFrW_search${query !== '' ? ' htuFrW_searchWithQuery' : ''}`, style: { display: 'flex', alignItems: 'center', gap: 4 } }, [
            h(Icon, { key: 's', name: 'search', size: 14, className: 'htuFrW_cellChevron' }),
            h('input', {
              key: 'q',
              ref: searchRef,
              type: 'text',
              role: 'searchbox',
              'aria-label': t('search.placeholder'),
              'aria-controls': `${id}-groups`,
              placeholder: t('search.placeholder'),
              value: query,
              readOnly: busy,
              style: {
                flex: 1, minWidth: 0, background: 'transparent', border: 'none', outline: 'none',
                color: 'inherit', font: 'inherit', fontSize: 12, lineHeight: 'normal',
              },
              onChange: (event) => changeQuery(event.target.value),
            }),
          ]),
          query !== '' && h('button', {
            key: 'x',
            type: 'button',
            className: 'htuFrW_searchClear',
            'aria-label': t('search.clear'),
            disabled: busy,
            onClick: () => {
              changeQuery('');
              searchRef.current?.focus();
            },
          }, h(Icon, { name: 'close', size: 12 })),
        ]),
        state.status === 'loading' && h('div', { key: 'loading', className: 'htuFrW_status' }, t('status.loading')),
        state.error !== null && lastAction.current === 'load' && h('div', { key: 'error', className: 'htuFrW_error' }, [
          h('span', { key: 'm' }, t('error.action', { message: state.error })),
          h('button', { key: 'r', type: 'button', className: 'mt-link', onClick: reload }, t('retry')),
        ]),
        ...state.failures.map((failure) => h('div', { key: `f:${failure.id}`, className: 'htuFrW_warning' }, [
          h('span', { key: 'm' }, t('warning.groupLoad', {
            name: failure.id === 'deepseek-account' ? t('provider.account') : failure.name,
            message: failure.message,
          })),
          h('button', { key: 'r', type: 'button', className: 'mt-link', onClick: reload }, t('retry')),
        ])),
        h('div', { key: 'hint', className: 'htuFrW_status mt-hint' }, t('groups.hint')),
        h('div', {
          id: `${id}-groups`,
          key: 'groups',
          ref: listRef,
          className: 'mt-groups',
          role: 'menu',
          'aria-label': t('groups.aria'),
          hidden: (searching ? filteredGroups : groups).length === 0,
        }, (searching ? filteredGroups : groups).map((group) => renderGroup(group, group.matches))),
        state.status === 'ready' && (searching ? filteredGroups : groups).length === 0 && h('div', {
          key: 'empty',
          className: 'htuFrW_empty',
          role: 'status',
        }, t(totalModels === 0 ? 'empty.models' : 'search.empty')),
      ];

      const effortPane = effortChoices.length === 0
        ? h('div', { key: 'empty', className: 'htuFrW_empty' }, t('empty.efforts'))
        : effortChoices.map((level) => h('button', {
          key: level.key,
          type: 'button',
          role: 'menuitemradio',
          'aria-checked': effectiveEffort === level.effort,
          className: 'htuFrW_option',
          disabled: busy,
          onClick: () => chooseEffort(level.effort),
        }, [
          h('span', { key: 'n', className: 'htuFrW_modelName' }, level.label),
          h('span', { key: 'k', className: 'htuFrW_check' }, pending !== null && pending.reasoningEffort === level.effort
            ? h(Spinner)
            : effectiveEffort === level.effort ? h(Icon, { name: 'check', size: 14 }) : null),
        ]));

      return h('div', { ref: rootRef, className: 'htuFrW_root', onKeyDown, onBlur }, [
        h('button', {
          key: 'trigger',
          ref: triggerRef,
          type: 'button',
          className: 'htuFrW_trigger',
          style: anchorStyle,
          'aria-label': triggerAria,
          'aria-haspopup': 'menu',
          'aria-expanded': open,
          'aria-controls': open ? `${id}-menu` : undefined,
          title: triggerAria,
          'aria-busy': busy,
          'data-selection-focus': selectionFocus ? '' : undefined,
          disabled: locked,
          onBlur: () => setSelectionFocus(false),
          onClick: () => (open ? close(true) : show()),
        }, [
          h(Icon, { key: 'i', name: 'layers', className: 'htuFrW_triggerIcon', size: 16 }),
          h('span', {
            key: 'l',
            className: 'htuFrW_triggerLabel',
            /* The composer row folds this to a bare icon when expanded controls cannot share a line. */
            style: { display: 'var(--dsh-composer-model-text-display, inline)' },
          }, triggerText),
          effortLabel !== undefined && h('span', {
            key: 'e',
            className: 'htuFrW_triggerEffort',
            style: { display: 'var(--dsh-composer-model-text-display, inline)' },
          }, effortLabel),
          busy ? h(Spinner, { key: 's' }) : h(Icon, { key: 'c', name: 'chevron', className: `htuFrW_chevron${open ? ' htuFrW_chevronOpen' : ''}`, size: 12 }),
        ]),
        open && createPortal(h('div', {
          key: 'menu',
          ref: menuRef,
          id: `${id}-menu`,
          className: 'htuFrW_menu mt-menu',
          style: anchorStyle,
          role: pane === 'model' ? 'group' : 'menu',
          'aria-label': pane === 'model' ? t('groups.aria') : t('menu.aria'),
          'aria-busy': state.status === 'loading' || busy,
        }, [
          pane === 'root' && rootPane.map((node) => (node === null ? null : { ...node, key: `root-${node.key}` })),
          pane === 'model' && modelPane.map((node) => (node === null ? null : { ...node, key: `model-${node.key}` })),
          pane === 'effort' && effortPane.map((node) => (node === null ? null : { ...node, key: `effort-${node.key}` })),
          toast !== null && h('div', { key: `toast-${toast.seq}`, className: 'mt-toast', role: 'status' }, toast.text),
        ]), document.body),
      ]);
    }

    const inject = ['slots', 'locale', 'modelDirectories', 'sessions'];

    /* A single-slot seat: mounting twice would replace itself, so the guard is
       idempotent per cordis context. */
    const mounted = new WeakSet();

    return {
      inject,
      apply(ctx) {
        if (mounted.has(ctx)) return;
        mounted.add(ctx);
        ctx.effect(() => ctx.locale.register(NS, DICT), 'dsh-model-tree: dictionaries');

        /* The scope also provides 'sessions', which inject declares. */
        ctx.inject(['slots', 'modelDirectories'], (scope) => {
          const models = scope.modelDirectories;
          const sessions = scope.get('sessions');
          scope.slots.inject('conversation.input.model', () => scope.slots.register({
            name: 'conversation.input.model',
            kind: 'single',
            scope: 'session',
            locale: NS,
            /* The component passes its own id where one is needed; the face
               itself never closes over a session. */
            hooks: () => {
              const availableFor = (id) => sessions === undefined || sessions.subagentAddress(id) === undefined;
              return {
                directory: {
                  getSnapshot: () => (selector, id) => selector(models.directoryFor(id)),
                  subscribe: () => () => {},
                },
                load: {
                  getSnapshot: () => (fetch, id) => {
                    if (availableFor(id)) models.directoryFor(id).load().catch(() => {});
                  },
                  subscribe: () => () => {},
                },
                select: {
                  getSnapshot: () => (submit, id, selection) => (availableFor(id)
                    ? models.directoryFor(id).select(selection)
                    : Promise.resolve(undefined)),
                  subscribe: () => () => {},
                },
                resolveText: { getSnapshot: () => (text) => scope.locale.resolveText(text), subscribe: () => () => {} },
              };
            },
          }, ModelTreePicker));
        });
      },
    };
  },
});
