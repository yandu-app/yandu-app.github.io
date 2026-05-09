import{_ as s,o as n,c as e,ae as t}from"./chunks/framework.RRduUuAx.js";const u=JSON.parse('{"title":"i18n 国际化架构","description":"","frontmatter":{},"headers":[],"relativePath":"architecture/i18n.md","filePath":"architecture/i18n.md"}'),p={name:"architecture/i18n.md"};function l(r,a,c,o,d,i){return n(),e("div",null,[...a[0]||(a[0]=[t(`<h1 id="i18n-国际化架构" tabindex="-1">i18n 国际化架构 <a class="header-anchor" href="#i18n-国际化架构" aria-label="Permalink to &quot;i18n 国际化架构&quot;">​</a></h1><blockquote><p>Yandu 的三进程 i18n 设计：加语言只加文件，不改代码。</p></blockquote><hr><h2 id="设计目标" tabindex="-1">设计目标 <a class="header-anchor" href="#设计目标" aria-label="Permalink to &quot;设计目标&quot;">​</a></h2><p>添加一门新语言（如 <code>ja</code>）只需：</p><ol><li>创建 <code>src/shared/locales/ja/</code> 目录（复制任意现有语言的 namespace 文件并翻译）</li><li>创建 <code>src/shared/locales/kernel/ja.ts</code>（翻译 kernel 层字符串）</li></ol><p>零代码改动。<code>import.meta.glob</code> 在构建时自动发现新语言。</p><p><strong>禁止的做法</strong>：在代码中硬编码语言列表。<code>Locale</code> 类型是 <code>string</code>，不是联合类型。语言集合由 glob 结果推导。</p><hr><h2 id="三层架构" tabindex="-1">三层架构 <a class="header-anchor" href="#三层架构" aria-label="Permalink to &quot;三层架构&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>┌─────────────────────────────────────────────────┐</span></span>
<span class="line"><span>│  Renderer (i18next + react-i18next)             │</span></span>
<span class="line"><span>│  entry: src/shared/i18n/react.ts                │</span></span>
<span class="line"><span>│  resources: import.meta.glob lazy load          │</span></span>
<span class="line"><span>│  init 立即完成，资源后台异步注入                   │</span></span>
<span class="line"><span>├─────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│  Main Process (i18next)                         │</span></span>
<span class="line"><span>│  entry: src/main/i18n.ts                        │</span></span>
<span class="line"><span>│  resources: buildI18nextResources([lang])       │</span></span>
<span class="line"><span>├─────────────────────────────────────────────────┤</span></span>
<span class="line"><span>│  Kernel (custom translator)                     │</span></span>
<span class="line"><span>│  entry: src/main/kernel/i18n.ts                 │</span></span>
<span class="line"><span>│  initKernelI18n() 预加载所有 kernel locale       │</span></span>
<span class="line"><span>│  getCurrentTranslator() 同步可用                  │</span></span>
<span class="line"><span>└─────────────────────────────────────────────────┘</span></span></code></pre></div><p>三层共享 <code>src/shared/i18n/resources.ts</code> — 集注册表与资源加载于一体。</p><hr><h2 id="启动流程" tabindex="-1">启动流程 <a class="header-anchor" href="#启动流程" aria-label="Permalink to &quot;启动流程&quot;">​</a></h2><h3 id="renderer-不阻塞首帧" tabindex="-1">Renderer（不阻塞首帧） <a class="header-anchor" href="#renderer-不阻塞首帧" aria-label="Permalink to &quot;Renderer（不阻塞首帧）&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>main.tsx</span></span>
<span class="line"><span>  → ReactDOM.createRoot().render(&lt;App /&gt;)    [立即挂载，首帧可见]</span></span>
<span class="line"><span>  → initReactI18n()                           [后台异步]</span></span>
<span class="line"><span>       → i18n.init({ resources: {} })         [空资源，瞬间完成]</span></span>
<span class="line"><span>       → loadLocaleResources(DEFAULT_LOCALE)  [只加载一种语言]</span></span>
<span class="line"><span>       → addResourceBundle()                  [注入后 React 自动重渲染]</span></span>
<span class="line"><span>       → IPC getLanguage() → changeLanguage() [按需切换]</span></span></code></pre></div><h3 id="main-process" tabindex="-1">Main Process <a class="header-anchor" href="#main-process" aria-label="Permalink to &quot;Main Process&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>bootstrapCore()</span></span>
<span class="line"><span>  → initDatabase() → configManager.init()</span></span>
<span class="line"><span>  → initKernelI18n()                         [预加载所有 kernel locale]</span></span>
<span class="line"><span>  → initFeedAdapters() / initConverters()    [读取已缓存的 kernel locale]</span></span></code></pre></div><hr><h2 id="资源构建器-注册表" tabindex="-1">资源构建器 + 注册表 <a class="header-anchor" href="#资源构建器-注册表" aria-label="Permalink to &quot;资源构建器 + 注册表&quot;">​</a></h2><p><code>src/shared/i18n/resources.ts</code> 使用 <code>import.meta.glob</code>（无 eager）自动发现 locale 文件：</p><table tabindex="0"><thead><tr><th>函数</th><th>说明</th></tr></thead><tbody><tr><td><code>getAvailableLocales()</code></td><td>从 glob keys 推导语言列表（不加载内容）</td></tr><tr><td><code>resolveToSupported(raw)</code></td><td>BCP-47 → 最近可用语言（带 Map 缓存）</td></tr><tr><td><code>loadLocaleResources(lang)</code></td><td>按需加载一种语言的 i18next 资源</td></tr><tr><td><code>buildI18nextResources(langs?)</code></td><td>批量加载多种语言</td></tr><tr><td><code>buildKernelResources(langs?)</code></td><td>批量加载 kernel 资源</td></tr><tr><td><code>getKernelLocalesForScope(scope, id)</code></td><td>从已缓存的 kernel locale 提取 adapter/converter locale</td></tr></tbody></table><p>所有加载函数都有 Map 缓存，同一语言只加载一次。</p><hr><h2 id="adapter-converter-的-locale" tabindex="-1">Adapter / Converter 的 locale <a class="header-anchor" href="#adapter-converter-的-locale" aria-label="Permalink to &quot;Adapter / Converter 的 locale&quot;">​</a></h2><p>Adapter 和 Converter 不实现 <code>getLocales()</code> 方法。locale 数据存储在 kernel locale 文件的 <code>adapters.{id}</code> 和 <code>converters.{id}</code> 路径下。注册时由 <code>FeedAdapterRegistry</code> / <code>ConverterRegistry</code> 调用 <code>getKernelLocalesForScope()</code> 从已加载的 kernel 缓存中提取。</p><hr><h2 id="加语言的完整流程" tabindex="-1">加语言的完整流程 <a class="header-anchor" href="#加语言的完整流程" aria-label="Permalink to &quot;加语言的完整流程&quot;">​</a></h2><p>以添加日语 (<code>ja</code>) 为例：</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span># 1. Renderer + Main namespace 翻译</span></span>
<span class="line"><span>cp -r src/shared/locales/en/ src/shared/locales/ja/</span></span>
<span class="line"><span># 翻译 ja/ 下的 namespace 文件</span></span>
<span class="line"><span># 确保 ja/index.ts 导出 const locales = { ... }</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 2. Kernel 翻译</span></span>
<span class="line"><span>cp src/shared/locales/kernel/en.ts src/shared/locales/kernel/ja.ts</span></span>
<span class="line"><span># 翻译所有字符串</span></span>
<span class="line"><span># 确保导出 const kernelLocales = { ... }</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 3. 完成</span></span>
<span class="line"><span>pnpm dev</span></span>
<span class="line"><span># 设置页自动出现 Japanese 选项</span></span></code></pre></div><p>不需要修改任何代码文件。</p><hr><h2 id="目录结构" tabindex="-1">目录结构 <a class="header-anchor" href="#目录结构" aria-label="Permalink to &quot;目录结构&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>src/shared/</span></span>
<span class="line"><span>├── i18n/</span></span>
<span class="line"><span>│   ├── core.ts          # 翻译引擎（Locale = string, createTranslator）</span></span>
<span class="line"><span>│   ├── resources.ts     # 资源构建器 + 注册表（import.meta.glob lazy）</span></span>
<span class="line"><span>│   ├── react.ts         # renderer 统一入口（initReactI18n + i18n 实例）</span></span>
<span class="line"><span>│   └── index.ts         # barrel export</span></span>
<span class="line"><span>└── locales/</span></span>
<span class="line"><span>    ├── zh/</span></span>
<span class="line"><span>    │   ├── index.ts      # export const locales = { ... }</span></span>
<span class="line"><span>    │   └── *.locales.ts</span></span>
<span class="line"><span>    ├── en/</span></span>
<span class="line"><span>    │   └── ...</span></span>
<span class="line"><span>    └── kernel/</span></span>
<span class="line"><span>        ├── zh.ts         # export const kernelLocales = { ... }</span></span>
<span class="line"><span>        └── en.ts</span></span>
<span class="line"><span></span></span>
<span class="line"><span>src/main/</span></span>
<span class="line"><span>├── i18n.ts              # 主进程 i18next init</span></span>
<span class="line"><span>└── kernel/</span></span>
<span class="line"><span>    └── i18n.ts          # kernel translator (initKernelI18n + getCurrentTranslator)</span></span></code></pre></div><hr><h2 id="相关文件" tabindex="-1">相关文件 <a class="header-anchor" href="#相关文件" aria-label="Permalink to &quot;相关文件&quot;">​</a></h2><table tabindex="0"><thead><tr><th>层级</th><th>文件</th><th>职责</th></tr></thead><tbody><tr><td>翻译引擎</td><td><code>src/shared/i18n/core.ts</code></td><td><code>createTranslator</code>、<code>interpolate</code>、<code>getNestedValue</code></td></tr><tr><td>资源+注册表</td><td><code>src/shared/i18n/resources.ts</code></td><td>lazy glob 加载、缓存、resolveToSupported</td></tr><tr><td>Renderer 入口</td><td><code>src/shared/i18n/react.ts</code></td><td>i18next init + React 挂载解耦</td></tr><tr><td>Main 入口</td><td><code>src/main/i18n.ts</code></td><td>主进程 i18next 初始化</td></tr><tr><td>Kernel 入口</td><td><code>src/main/kernel/i18n.ts</code></td><td>kernel 翻译器初始化 + 语言检测</td></tr><tr><td>Bootstrap</td><td><code>src/core/bootstrap.ts</code></td><td>启动序列（await initKernelI18n）</td></tr><tr><td>Lint</td><td><code>scripts/i18n-lint.ts</code></td><td>locale key 完整性检查</td></tr></tbody></table>`,37)])])}const b=s(p,[["render",l]]);export{u as __pageData,b as default};
