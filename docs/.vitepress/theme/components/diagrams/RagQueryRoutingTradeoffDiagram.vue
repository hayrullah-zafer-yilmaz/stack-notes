<template>
  <DiagramFrame caption="Sayfadaki sekiz sorgunun sonucu (yönlendirici puanları elle yazıldı). Yalnızca ilk rotayı aramak en ucuz yoldur ama sekiz sorgunun üçünde ilgili indeks hiç aranmaz. Bütün indeksleri aramak hiçbir şeyi kaçırmaz ama üç kat arama yapar. Eşik ve fark kuralıyla çalışan uyarlamalı yönlendirici, sorgu başına 1,62 aramayla sekizde yediyi bulur.">
    <svg viewBox="0 0 720 220" role="img" aria-labelledby="r08b-title r08b-desc">
      <title id="r08b-title">Yönlendirme stratejilerinin duyarlılığı ve maliyeti</title>
      <desc id="r08b-desc">İki yan yana yatay çubuk grafik, üç satır: ilk rota, uyarlamalı ve hepsi. Soldaki grafik ilgili indeksin arandığı sorgu sayısını gösterir: 5, 7 ve 8 (sekizde). Sağdaki grafik sorgu başına ortalama indeks aramasını gösterir: 1,00, 1,62 ve 3,00.</desc>

      <text class="t-sm t-b" x="220" y="20">Duyarlılık (ilgili indeks arandı mı?)</text>
      <text class="t-sm t-b" x="540" y="20">Sorgu başına indeks araması</text>

      <text class="t-sm t-end" x="100" y="58">ilk rota</text>
      <text class="t-sm t-end" x="100" y="108">uyarlamalı</text>
      <text class="t-sm t-end" x="100" y="158">hepsi</text>

      <rect class="n-tip" x="110" y="44" width="137.5" height="28" rx="3" />
      <text class="t-xs t-b t-start" x="253.5" y="58">5/8</text>
      <rect class="n-tip" x="110" y="94" width="192.5" height="28" rx="3" />
      <text class="t-xs t-b t-start" x="308.5" y="108">7/8</text>
      <rect class="n-tip" x="110" y="144" width="220" height="28" rx="3" />
      <text class="t-xs t-b t-start" x="336" y="158">8/8</text>

      <path class="l-axis" d="M110 186 H330" />
      <text class="t-xs t-muted" x="110" y="200">0</text>
      <text class="t-xs t-muted" x="330" y="200">8</text>

      <rect class="n-warn" x="440" y="44" width="66.7" height="28" rx="3" />
      <text class="t-xs t-b t-start" x="512.7" y="58">1,00</text>
      <rect class="n-warn" x="440" y="94" width="108" height="28" rx="3" />
      <text class="t-xs t-b t-start" x="554" y="108">1,62</text>
      <rect class="n-warn" x="440" y="144" width="200" height="28" rx="3" />
      <text class="t-xs t-b t-start" x="646" y="158">3,00</text>

      <path class="l-axis" d="M440 186 H640" />
      <text class="t-xs t-muted" x="440" y="200">0</text>
      <text class="t-xs t-muted" x="640" y="200">3</text>
    </svg>
  </DiagramFrame>
</template>
