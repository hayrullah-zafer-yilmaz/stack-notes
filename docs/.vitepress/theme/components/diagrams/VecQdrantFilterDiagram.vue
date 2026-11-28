<template>
  <DiagramFrame caption="Sayfadaki standart kütüphane örneğinin sayıları. 1000 noktanın yalnızca 27'si filtreye uyuyor. Önce en yakın 10 noktayı bulup sonra filtrelemek hiç sonuç bırakmadı. Filtreyi aramanın içine almak, yani yalnızca uygun noktalar arasında en yakınları aramak, istenen 3 sonucu verdi. Qdrant filtreyi bu ikinci yolla, payload indeksleri ve filtreye duyarlı HNSW ile uygular.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="vci4-title vci4-desc">
      <title id="vci4-title">Sonradan filtreleme ile arama içinde filtreleme</title>
      <desc id="vci4-desc">Solda sonradan filtreleme: 1000 nokta, en yakın 10, filtre, 0 sonuç. Sağda arama içinde filtreleme: 1000 nokta, payload indeksiyle 27 uygun nokta, bunlar arasında en yakın 3, 3 sonuç.</desc>
      <defs>
        <marker id="vci4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b t-warn" x="185" y="24">Önce ara, sonra filtrele</text>
      <rect class="n" x="60" y="44" width="250" height="40" rx="6" />
      <text class="t-sm" x="185" y="64">1000 nokta</text>
      <path class="l" d="M185 84 V102" marker-end="url(#vci4-ah)" />
      <rect class="n" x="60" y="106" width="250" height="40" rx="6" />
      <text class="t-sm" x="185" y="126">vektöre en yakın 10 nokta</text>
      <path class="l" d="M185 146 V164" marker-end="url(#vci4-ah)" />
      <rect class="n" x="60" y="168" width="250" height="40" rx="6" />
      <text class="t-sm" x="185" y="188">filtre: İzmir, stokta, fiyat koşulu</text>
      <path class="l l-warn" d="M185 208 V226" marker-end="url(#vci4-ah)" />
      <rect class="n-warn" x="60" y="230" width="250" height="40" rx="6" />
      <text class="t-sm t-b t-on-warn" x="185" y="250">0 sonuç</text>

      <text class="t-b t-tip" x="535" y="24">Filtreyle birlikte ara</text>
      <rect class="n" x="410" y="44" width="250" height="40" rx="6" />
      <text class="t-sm" x="535" y="64">1000 nokta</text>
      <path class="l" d="M535 84 V102" marker-end="url(#vci4-ah)" />
      <rect class="n" x="410" y="106" width="250" height="40" rx="6" />
      <text class="t-sm" x="535" y="126">payload indeksi: 27 uygun nokta</text>
      <path class="l" d="M535 146 V164" marker-end="url(#vci4-ah)" />
      <rect class="n" x="410" y="168" width="250" height="40" rx="6" />
      <text class="t-sm" x="535" y="188">yalnızca bunlar arasında en yakın 3</text>
      <path class="l l-tip" d="M535 208 V226" marker-end="url(#vci4-ah)" />
      <rect class="n-tip" x="410" y="230" width="250" height="40" rx="6" />
      <text class="t-sm t-b t-on-tip" x="535" y="250">3 sonuç</text>
    </svg>
  </DiagramFrame>
</template>
