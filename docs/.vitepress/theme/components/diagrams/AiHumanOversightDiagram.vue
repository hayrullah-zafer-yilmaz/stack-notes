<template>
  <DiagramFrame caption="İnsan gözetiminin üç düzeyi. Solda insan her kararı onaylar; ortada sistem kendi karar verir ama insan izler ve gerektiğinde durdurur; sağda insan yalnızca sistemi tasarlar ve sonradan denetler. Bir kararın etkisi büyüdükçe soldaki düzene yaklaşmak gerekir.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="yzi6-title yzi6-desc">
      <title id="yzi6-title">İnsan döngüde, döngünün üstünde ve döngü dışında</title>
      <desc id="yzi6-desc">Üç sütun. Birincide model, insan ve karar kutuları alt alta dizilir: insan kararı onaylar. İkincide model doğrudan karara bağlanır, yanda duran insan kesikli bir okla süreci izler ve durdurabilir. Üçüncüde model doğrudan karara bağlanır, insan kutusu yoktur.</desc>
      <defs>
        <marker id="yzi6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzi6-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="15" y="15" width="220" height="54" rx="6" />
      <text class="t-b" x="125" y="35">İnsan döngüde</text>
      <text class="t-xs t-muted" x="125" y="55">human-in-the-loop</text>

      <rect class="n-strong" x="250" y="15" width="220" height="54" rx="6" />
      <text class="t-b" x="360" y="35">İnsan döngünün üstünde</text>
      <text class="t-xs t-muted" x="360" y="55">human-on-the-loop</text>

      <rect class="n-strong" x="485" y="15" width="220" height="54" rx="6" />
      <text class="t-b" x="595" y="35">İnsan döngü dışında</text>
      <text class="t-xs t-muted" x="595" y="55">human-out-of-the-loop</text>

      <rect class="n" x="65" y="90" width="120" height="38" rx="6" />
      <text class="t-sm" x="125" y="109">Model önerir</text>
      <rect class="n-accent" x="65" y="160" width="120" height="38" rx="6" />
      <text class="t-sm t-b t-on-accent" x="125" y="179">İnsan onaylar</text>
      <rect class="n-tip" x="65" y="230" width="120" height="38" rx="6" />
      <text class="t-sm t-b t-on-tip" x="125" y="249">Karar</text>
      <path class="l" d="M125 128 V156" marker-end="url(#yzi6-ah)" />
      <path class="l" d="M125 198 V226" marker-end="url(#yzi6-ah)" />

      <rect class="n" x="260" y="90" width="140" height="38" rx="6" />
      <text class="t-sm" x="330" y="109">Model karar verir</text>
      <rect class="n-tip" x="270" y="230" width="120" height="38" rx="6" />
      <text class="t-sm t-b t-on-tip" x="330" y="249">Karar</text>
      <path class="l" d="M330 128 V226" marker-end="url(#yzi6-ah)" />
      <rect class="n-accent" x="405" y="160" width="60" height="38" rx="6" />
      <text class="t-sm t-b t-on-accent" x="435" y="179">İnsan</text>
      <path class="l-accent l-dash" d="M405 179 H334" marker-end="url(#yzi6-ah-accent)" />
      <text class="t-xs t-accent" x="435" y="212">izler ve</text>
      <text class="t-xs t-accent" x="435" y="226">durdurur</text>

      <rect class="n" x="525" y="90" width="140" height="38" rx="6" />
      <text class="t-sm" x="595" y="109">Model karar verir</text>
      <rect class="n-tip" x="535" y="230" width="120" height="38" rx="6" />
      <text class="t-sm t-b t-on-tip" x="595" y="249">Karar</text>
      <path class="l" d="M595 128 V226" marker-end="url(#yzi6-ah)" />

      <text class="t-xs t-muted" x="125" y="292">ör. tıbbi tanı önerisi:</text>
      <text class="t-xs t-muted" x="125" y="308">son sözü hekim söyler</text>
      <text class="t-xs t-muted" x="360" y="292">ör. içerik filtresi:</text>
      <text class="t-xs t-muted" x="360" y="308">görevli örnekleri inceler</text>
      <text class="t-xs t-muted" x="595" y="292">ör. spam filtresi:</text>
      <text class="t-xs t-muted" x="595" y="308">kişi sonradan düzeltir</text>
    </svg>
  </DiagramFrame>
</template>
