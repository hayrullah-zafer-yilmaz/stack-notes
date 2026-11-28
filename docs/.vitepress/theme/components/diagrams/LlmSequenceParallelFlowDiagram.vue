<template>
  <DiagramFrame caption="Dizi paralelliği, tensör paralelliğinin boş bıraktığı bölgeleri de böler. LayerNorm ve Dropout gibi her token'a ayrı ayrı uygulanan işlemlerde her GPU token'ların yalnızca bir kısmını tutar. Dikkat ve MLP'den önce all-gather bütün token'ları toplar, sonra reduce-scatter sonuçları toplayıp yeniden token'lara göre böler.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lmo13-title lmo13-desc">
      <title id="lmo13-title">Dizi paralelliği ile tensör paralelliği arasındaki geçişler</title>
      <desc id="lmo13-desc">Üç sütun ve iki GPU satırı. Sol ve sağ sütunlar dizi paralel bölgelerdir: GPU 0 token 1-2'yi, GPU 1 token 3-4'ü tutar. Orta sütun tensör paralel bölgedir: her GPU dört token'ın hepsini ve ağırlıkların yarısını tutar. Soldan ortaya çapraz oklar all-gather, ortadan sağa çapraz oklar reduce-scatter iletişimidir.</desc>
      <defs>
        <marker id="lmo13-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmo13-ah-info" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="85" y="18">dizi paralel</text>
      <text class="t-xs t-muted" x="85" y="36">LayerNorm, Dropout</text>
      <text class="t-sm t-b" x="365" y="18">tensör paralel</text>
      <text class="t-xs t-muted" x="365" y="36">Dikkat ya da MLP</text>
      <text class="t-sm t-b" x="635" y="18">dizi paralel</text>
      <text class="t-xs t-muted" x="635" y="36">Dropout, LayerNorm</text>
      <rect class="n-plain" x="20" y="52" width="130" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="85" y="64">GPU 0</text>
      <rect class="n-strong" x="32" y="82" width="106" height="26" rx="3" />
      <text class="t-xs" x="85" y="95">token 1-2</text>
      <text class="t-xs t-muted" x="85" y="126">tam ağırlık (küçük)</text>
      <rect class="n-plain" x="280" y="52" width="170" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="365" y="64">GPU 0</text>
      <rect class="n-strong" x="292" y="78" width="146" height="24" rx="3" />
      <text class="t-xs" x="365" y="90">token 1-4 (hepsi)</text>
      <rect class="n-accent" x="292" y="110" width="146" height="24" rx="3" />
      <text class="t-xs t-on-accent" x="365" y="122">ağırlıkların yarısı</text>
      <rect class="n-plain" x="570" y="52" width="130" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="635" y="64">GPU 0</text>
      <rect class="n-strong" x="582" y="82" width="106" height="26" rx="3" />
      <text class="t-xs" x="635" y="95">token 1-2</text>
      <text class="t-xs t-muted" x="635" y="126">tam ağırlık (küçük)</text>

      <rect class="n-plain" x="20" y="162" width="130" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="85" y="174">GPU 1</text>
      <rect class="n-strong" x="32" y="192" width="106" height="26" rx="3" />
      <text class="t-xs" x="85" y="205">token 3-4</text>
      <text class="t-xs t-muted" x="85" y="236">tam ağırlık (küçük)</text>
      <rect class="n-plain" x="280" y="162" width="170" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="365" y="174">GPU 1</text>
      <rect class="n-strong" x="292" y="188" width="146" height="24" rx="3" />
      <text class="t-xs" x="365" y="200">token 1-4 (hepsi)</text>
      <rect class="n-info" x="292" y="220" width="146" height="24" rx="3" />
      <text class="t-xs t-on-info" x="365" y="232">ağırlıkların yarısı</text>
      <rect class="n-plain" x="570" y="162" width="130" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="635" y="174">GPU 1</text>
      <rect class="n-strong" x="582" y="192" width="106" height="26" rx="3" />
      <text class="t-xs" x="635" y="205">token 3-4</text>
      <text class="t-xs t-muted" x="635" y="236">tam ağırlık (küçük)</text>

      <path class="l-accent" d="M150 95 C200 95 220 95 276 95" marker-end="url(#lmo13-ah-accent)" />
      <path class="l-accent" d="M150 95 C200 95 220 205 276 205" marker-end="url(#lmo13-ah-accent)" />
      <path class="l-accent" d="M150 205 C200 205 220 205 276 205" marker-end="url(#lmo13-ah-accent)" />
      <path class="l-accent" d="M150 205 C200 205 220 95 276 95" marker-end="url(#lmo13-ah-accent)" />
      <text class="t-xs t-b t-accent" x="215" y="66">all-gather</text>
      <path class="l-info" d="M450 95 C500 95 520 95 566 95" marker-end="url(#lmo13-ah-info)" />
      <path class="l-info" d="M450 95 C500 95 520 205 566 205" marker-end="url(#lmo13-ah-info)" />
      <path class="l-info" d="M450 205 C500 205 520 205 566 205" marker-end="url(#lmo13-ah-info)" />
      <path class="l-info" d="M450 205 C500 205 520 95 566 95" marker-end="url(#lmo13-ah-info)" />
      <text class="t-xs t-b t-info" x="510" y="66">reduce-scatter</text>
      <text class="t-xs t-muted" x="360" y="284">Tensör paralelliğindeki tek all-reduce, bir reduce-scatter ve bir all-gather'a ayrılır; iletişim hacmi artmaz.</text>
    </svg>
  </DiagramFrame>
</template>
