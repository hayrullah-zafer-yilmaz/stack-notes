<template>
  <DiagramFrame caption="Bağlamsal parçalamada parçanın sınırları değişmez; yalnızca indekslenen metin zenginleşir. Belge başlığı, bölüm yolu ve bir LLM'in yazdığı yerleştirici cümle parçanın başına eklenir ve bu birleşik metin hem vektör indeksine hem BM25 indeksine yazılır. Özgün parça ayrı saklanır: kullanıcıya gösterilen alıntı ve atıf denetimi yalnızca onu kullanır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r06c-title r06c-desc">
      <title id="r06c-title">Parçaya bağlam eklemek ve iki metnin ayrı yolları</title>
      <desc id="r06c-desc">Solda üst üste dört kutu: belge başlığı, bölüm yolu, LLM bağlamı ve en altta özgün parça metni. İlk üçü bağlamdır. Bağlam ile metnin birleşimi oklarla sağdaki vektör indeksine ve BM25 indeksine gider. Özgün parça ise ayrı oklarla kullanıcıya gösterilen alıntıya ve cevap üreten LLM'e gider.</desc>
      <defs>
        <marker id="r06c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="r06c-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-accent t-start" x="30" y="18">bağlam (indekslenir)</text>
      <rect class="n-info" x="30" y="28" width="350" height="26" rx="5" />
      <text class="t-xs t-on-info t-start" x="40" y="41">Belge: Atlas Lojistik 2025 Faaliyet Raporu</text>
      <rect class="n-info" x="30" y="58" width="350" height="26" rx="5" />
      <text class="t-xs t-on-info t-start" x="40" y="71">Bölüm: Finansal sonuçlar &gt; Gelir</text>
      <rect class="n-accent" x="30" y="88" width="350" height="26" rx="5" />
      <text class="t-xs t-on-accent t-start" x="40" y="101">LLM bağlamı: söz edilen şirket Atlas Lojistik</text>

      <rect class="n-strong" x="30" y="126" width="350" height="30" rx="5" />
      <text class="t-xs t-start" x="40" y="141">Şirketin geliri önceki yıla göre yüzde 12 arttı.</text>
      <text class="t-xs t-b t-muted t-start" x="30" y="172">özgün parça (ayrı saklanır)</text>

      <path class="l-accent" d="M380 70 L466 48" marker-end="url(#r06c-aha)" />
      <path class="l-accent" d="M380 80 L466 96" marker-end="url(#r06c-aha)" />
      <text class="t-xs t-accent" x="420" y="22">bağlam + metin</text>

      <rect class="n-tip" x="470" y="28" width="230" height="40" rx="6" />
      <text class="t-sm t-b t-on-tip" x="585" y="42">Vektör indeksi</text>
      <text class="t-xs t-on-tip" x="585" y="58">gömme modeli bağlamı görür</text>
      <rect class="n-tip" x="470" y="76" width="230" height="40" rx="6" />
      <text class="t-sm t-b t-on-tip" x="585" y="90">BM25 indeksi</text>
      <text class="t-xs t-on-tip" x="585" y="106">şirket adı artık eşleşir</text>

      <path class="l l-dash" d="M380 141 L466 162" marker-end="url(#r06c-ah)" />
      <path class="l l-dash" d="M380 146 L466 210" marker-end="url(#r06c-ah)" />
      <text class="t-xs t-muted" x="420" y="236">yalnızca metin</text>

      <rect class="n-plain" x="470" y="144" width="230" height="40" rx="6" />
      <text class="t-sm t-b" x="585" y="158">Alıntı ve atıf</text>
      <text class="t-xs t-muted" x="585" y="174">kullanıcı belgede yazanı görür</text>
      <rect class="n-plain" x="470" y="192" width="230" height="40" rx="6" />
      <text class="t-sm t-b" x="585" y="206">Cevap üreten LLM</text>
      <text class="t-xs t-muted" x="585" y="222">metin + başlık ve yol</text>
    </svg>
  </DiagramFrame>
</template>
