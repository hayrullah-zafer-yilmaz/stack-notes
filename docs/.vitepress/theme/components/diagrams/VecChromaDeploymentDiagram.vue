<template>
  <DiagramFrame caption="Chroma'nın üç dağıtım biçimi aynı istemci API'sini kullanır. Yerel biçimde veritabanı uygulamanızın süreci içinde çalışır; tek düğüm biçiminde ayrı bir sunucu sürecine HTTP ile bağlanırsınız; dağıtık biçim ve onun yönetilen hali Chroma Cloud ise çok servisli bir kurulumdur. Tek düğümde indeks HNSW, dağıtık kurulumda SPANN'dir (Chroma belgeleri, 2026).">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vci1-title vci1-desc">
      <title id="vci1-title">Chroma dağıtım biçimleri</title>
      <desc id="vci1-desc">Üstte uygulama kutusu: aynı Python API'si. Üç ok aşağıda üç kutuya iner: yerel gömülü kullanım, tek düğüm sunucu, dağıtık kurulum ya da Chroma Cloud. Her kutuda istemci sınıfı, çalıştığı yer ve indeks türü yazar.</desc>
      <defs>
        <marker id="vci1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="160" y="20" width="400" height="56" rx="6" />
      <text class="t-sm t-b" x="360" y="38">Uygulamanız: aynı Python API'si</text>
      <text class="t-xs t-mono" x="360" y="60">create_collection · add · query</text>

      <path class="l" d="M260 76 V94 H128 V112" marker-end="url(#vci1-ah)" />
      <path class="l" d="M360 76 V112" marker-end="url(#vci1-ah)" />
      <path class="l" d="M460 76 V94 H592 V112" marker-end="url(#vci1-ah)" />

      <rect class="n-tip" x="20" y="116" width="216" height="164" rx="6" />
      <text class="t-b t-on-tip" x="128" y="138">Yerel (gömülü)</text>
      <text class="t-xs t-mono t-on-tip" x="128" y="164">EphemeralClient</text>
      <text class="t-xs t-mono t-on-tip" x="128" y="182">PersistentClient</text>
      <text class="t-xs t-on-tip" x="128" y="208">uygulamayla aynı süreçte</text>
      <text class="t-xs t-on-tip" x="128" y="226">veri: bellek ya da klasör</text>
      <text class="t-xs t-b t-on-tip" x="128" y="256">indeks: HNSW</text>

      <rect class="n-info" x="252" y="116" width="216" height="164" rx="6" />
      <text class="t-b t-on-info" x="360" y="138">Tek düğüm sunucu</text>
      <text class="t-xs t-mono t-on-info" x="360" y="164">HttpClient</text>
      <text class="t-xs t-mono t-on-info" x="360" y="182">chroma run</text>
      <text class="t-xs t-on-info" x="360" y="208">ayrı süreç ya da konteyner</text>
      <text class="t-xs t-on-info" x="360" y="226">küçük ve orta yükler</text>
      <text class="t-xs t-b t-on-info" x="360" y="256">indeks: HNSW</text>

      <rect class="n-accent" x="484" y="116" width="216" height="164" rx="6" />
      <text class="t-b t-on-accent" x="592" y="138">Dağıtık / Chroma Cloud</text>
      <text class="t-xs t-mono t-on-accent" x="592" y="164">CloudClient</text>
      <text class="t-xs t-on-accent" x="592" y="182">Search API yalnızca burada</text>
      <text class="t-xs t-on-accent" x="592" y="208">çok servis, nesne depolama</text>
      <text class="t-xs t-on-accent" x="592" y="226">Cloud: yönetilen hizmet</text>
      <text class="t-xs t-b t-on-accent" x="592" y="256">indeks: SPANN</text>
    </svg>
  </DiagramFrame>
</template>
