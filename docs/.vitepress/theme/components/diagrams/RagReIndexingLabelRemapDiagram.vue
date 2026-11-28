<template>
  <DiagramFrame caption="Değerlendirme etiketi parça kimliğiyle saklanırsa parçalama değiştiğinde anlamını yitirir. Etiket belgedeki karakter aralığıyla saklanırsa, her yeni parçalamada o aralıkla örtüşen parçalar bulunarak yeniden eşlenebilir. Örnekte doğru cevap eski cümle parçalamasında tek bir parçadayken, 40 karakterlik yeni parçalamada iki parçaya bölünür. Sayılar sayfadaki kodun çıktısıyla aynıdır.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="r06l-title r06l-desc">
      <title id="r06l-title">Karakter aralığıyla saklanan etiketin yeniden eşlenmesi</title>
      <desc id="r06l-desc">108 karakterlik bir metin yatay bir eksende. En üstte etiket: karakter 74 ile 107 arası. Ortada eski cümle parçalaması: 0-38, 38-73 ve 73-108; etiket yalnızca üçüncü parçayla örtüşür. Altta yeni 40 karakterlik parçalama: 0-40, 40-80 ve 80-108; etiket ikinci ve üçüncü parçayla örtüşür. Dikey kesikli çizgiler etiketin sınırlarını gösterir.</desc>

      <text class="t-xs t-b t-end" x="120" y="42">etiket</text>
      <rect class="n-accent" x="500" y="30" width="165" height="24" rx="4" />
      <text class="t-xs t-on-accent" x="582" y="42">cevap: karakter 74–107</text>

      <text class="t-xs t-b t-end" x="120" y="86">eski: cümle</text>
      <rect class="n-plain" x="130" y="74" width="188" height="24" rx="4" />
      <text class="t-xs" x="224" y="86">parça 0 (0–38)</text>
      <rect class="n-plain" x="322" y="74" width="173" height="24" rx="4" />
      <text class="t-xs" x="408" y="86">parça 1 (38–73)</text>
      <rect class="n-tip" x="497" y="74" width="173" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="583" y="86">parça 2 (73–108)</text>

      <text class="t-xs t-b t-end" x="120" y="130">yeni: 40 karakter</text>
      <rect class="n-plain" x="130" y="118" width="198" height="24" rx="4" />
      <text class="t-xs" x="229" y="130">parça 0 (0–40)</text>
      <rect class="n-tip" x="332" y="118" width="196" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="430" y="130">parça 1 (40–80)</text>
      <rect class="n-tip" x="532" y="118" width="138" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="601" y="130">parça 2 (80–108)</text>

      <path class="l-accent l-dash" d="M500 24 V152" />
      <path class="l-accent l-dash" d="M665 24 V152" />

      <path class="l l-thin l-dash" d="M20 162 H700" />
      <text class="t-xs t-start" x="20" y="182">eski parçalamada doğru parçalar: [2]</text>
      <text class="t-xs t-start" x="20" y="202">yeni parçalamada doğru parçalar: [1, 2]</text>
      <text class="t-xs t-b t-start" x="20" y="226">parça numarasıyla saklanan etiket ("parça 2") yeni parçalamada başka metni gösterir, parça 1'i kaçırır</text>
    </svg>
  </DiagramFrame>
</template>
