<template>
  <DiagramFrame caption="Bir Milvus koleksiyonu bölümlere (partition) ayrılabilir; her koleksiyonda kendiliğinden bir _default bölümü vardır. Her bölümün verisi segmentlerde durur: yeni yazılar önce büyüyen veriye girer, zamanla mühürlü segmentlere dönüştürülür ve bu segmentlerin indeksleri kurulur. Aramada partition_names verirseniz yalnızca o bölümlerin segmentleri taranır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vci6-title vci6-desc">
      <title id="vci6-title">Milvus koleksiyonu, bölümleri ve segmentleri</title>
      <desc id="vci6-desc">Solda notlar koleksiyonu: _default, tr ve en bölümleri alt alta. Her bölümde bir mühürlü segment ve bir büyüyen segment var. tr bölümü vurgulu. Sağda partition_names tr olan bir arama kutusu; ok yalnızca tr bölümüne gider.</desc>
      <defs>
        <marker id="vci6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="20" width="470" height="262" rx="8" />
      <text class="t-sm t-b t-start" x="36" y="40">Koleksiyon: notlar (dim=3, COSINE)</text>

      <rect class="n" x="40" y="58" width="430" height="64" rx="6" />
      <text class="t-sm t-b t-start" x="56" y="90">_default</text>
      <rect class="n-strong" x="170" y="70" width="140" height="40" rx="4" />
      <text class="t-xs" x="240" y="90">mühürlü segment</text>
      <rect class="n-ghost" x="320" y="70" width="136" height="40" rx="4" />
      <text class="t-xs" x="388" y="90">büyüyen segment</text>

      <rect class="n-accent" x="40" y="134" width="430" height="64" rx="6" />
      <text class="t-sm t-b t-start t-on-accent" x="56" y="166">tr</text>
      <rect class="n-strong" x="170" y="146" width="140" height="40" rx="4" />
      <text class="t-xs" x="240" y="166">mühürlü segment</text>
      <rect class="n-ghost" x="320" y="146" width="136" height="40" rx="4" />
      <text class="t-xs t-on-accent" x="388" y="166">büyüyen segment</text>

      <rect class="n" x="40" y="210" width="430" height="64" rx="6" />
      <text class="t-sm t-b t-start" x="56" y="242">en</text>
      <rect class="n-strong" x="170" y="222" width="140" height="40" rx="4" />
      <text class="t-xs" x="240" y="242">mühürlü segment</text>
      <rect class="n-ghost" x="320" y="222" width="136" height="40" rx="4" />
      <text class="t-xs" x="388" y="242">büyüyen segment</text>

      <rect class="n-accent" x="530" y="126" width="170" height="80" rx="6" />
      <text class="t-sm t-b t-on-accent" x="615" y="146">search(...)</text>
      <text class="t-xs t-mono t-on-accent" x="615" y="168">partition_names=</text>
      <text class="t-xs t-mono t-on-accent" x="615" y="186">["tr"]</text>
      <path class="l-accent" d="M530 166 H474" marker-end="url(#vci6-ah)" />
      <text class="t-xs t-muted" x="615" y="236">_default ve en taranmaz</text>
    </svg>
  </DiagramFrame>
</template>
