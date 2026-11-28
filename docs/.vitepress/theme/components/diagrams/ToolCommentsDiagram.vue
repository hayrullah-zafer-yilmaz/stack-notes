<template>
  <DiagramFrame caption="Araç yorumlarını kim okur? Her yönerge yorumunun anlamı yalnızca onu tanıyan araç için vardır: TypeScript, ESLint, Prettier, editör ve tarayıcının geliştirici araçları. JavaScript motoru bu satırların hepsini sıradan yorum olarak atar.">
    <svg viewBox="0 0 720 316" role="img" aria-labelledby="c5-title c5-desc">
      <title id="c5-title">Araç yorumları ve onları okuyan araçlar</title>
      <desc id="c5-desc">Solda bir kaynak dosyada beş yorum satırı vardır: // @ts-check, // eslint-disable-next-line no-console, // prettier-ignore, // TODO: önbelleği temizle ve //&#35; sourceMappingURL=app.js.map. Her satırdan sağdaki bir araca ok gider: TypeScript denetleyicisi, ESLint, Prettier, editör ile ESLint no-warning-comments kuralı ve tarayıcı DevTools. Altta, dosyadan kesikli bir okla bağlanan kutu, JavaScript motorunun bu satırların hepsini yorum olarak attığını söyler.</desc>
      <defs>
        <marker id="c5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-muted" x="200" y="22">Kaynak dosyadaki yorumlar</text>
      <text class="t-sm t-muted" x="570" y="22">Onları okuyan araç</text>

      <rect class="n" x="20" y="36" width="360" height="200" rx="6" />
      <text class="t-sm t-mono t-start" x="36" y="64">// @ts-check</text>
      <text class="t-sm t-mono t-start" x="36" y="100">// eslint-disable-next-line no-console</text>
      <text class="t-sm t-mono t-start" x="36" y="136">// prettier-ignore</text>
      <text class="t-sm t-mono t-start" x="36" y="172">// TODO: önbelleği temizle</text>
      <text class="t-sm t-mono t-start" x="36" y="208">//&#35; sourceMappingURL=app.js.map</text>

      <path class="l l-thin" d="M384 64 H436" marker-end="url(#c5-ah)" />
      <path class="l l-thin" d="M384 100 H436" marker-end="url(#c5-ah)" />
      <path class="l l-thin" d="M384 136 H436" marker-end="url(#c5-ah)" />
      <path class="l l-thin" d="M384 172 H436" marker-end="url(#c5-ah)" />
      <path class="l l-thin" d="M384 208 H436" marker-end="url(#c5-ah)" />

      <rect class="n-info" x="440" y="50" width="260" height="28" rx="4" />
      <text class="t-sm t-on-info" x="570" y="64">TypeScript denetleyicisi</text>
      <rect class="n-info" x="440" y="86" width="260" height="28" rx="4" />
      <text class="t-sm t-on-info" x="570" y="100">ESLint (kuralı kapatır)</text>
      <rect class="n-info" x="440" y="122" width="260" height="28" rx="4" />
      <text class="t-sm t-on-info" x="570" y="136">Prettier (biçimlendirmeyi atlar)</text>
      <rect class="n-info" x="440" y="158" width="260" height="28" rx="4" />
      <text class="t-sm t-on-info" x="570" y="172">Editör / ESLint no-warning-comments</text>
      <rect class="n-info" x="440" y="194" width="260" height="28" rx="4" />
      <text class="t-sm t-on-info" x="570" y="208">Tarayıcı DevTools (kaynak eşleme)</text>

      <path class="l l-dash" d="M200 236 V258" marker-end="url(#c5-ah)" />
      <rect class="n-strong" x="20" y="262" width="680" height="40" rx="6" />
      <text class="t-sm" x="360" y="282">JavaScript motoru bu satırların hepsini yorum olarak atar; anlamları yalnızca araçlar için vardır</text>
    </svg>
  </DiagramFrame>
</template>
