<template>
  <DiagramFrame caption="İki sütunlu bir PDF sayfasında okuma sırası. Daireler, metin parçalarının çıkarılan metindeki sırasını gösterir. Solda parçalar yalnızca yukarıdan aşağıya sıralanmış: sıra iki sütun arasında gidip gelir, cümleler birbirine karışır ve sayfa numarası metnin sonuna yapışır. Sağda parçalar önce sütuna, sonra satıra göre sıralanmış: her sütun kendi içinde okunur ve alt bilgi ayrı tutulur. Gerçek ayrıştırıcılar sütun sınırını sayfanın düzeninden çıkarır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r03l-title r03l-desc">
      <title id="r03l-title">İki sütunlu sayfada yanlış ve doğru okuma sırası</title>
      <desc id="r03l-desc">İki sayfa çizimi yan yana. Her sayfada solda üç, sağda üç metin satırı ve altta bir sayfa numarası var; her satırın yanındaki dairede okuma sırası yazar. Soldaki sayfada sıra sol ve sağ sütun arasında gidip gelir: 1 sol üst, 2 sağ üst, 3 sol orta, 4 sağ orta, 5 sol alt, 6 sağ alt ve 7 sayfa numarası. Sağdaki sayfada önce sol sütun 1, 2, 3, sonra sağ sütun 4, 5, 6 okunur ve sayfa numarası ayrı tutulur.</desc>

      <text class="t-sm t-b t-danger" x="170" y="18">Satır sırası (yanlış)</text>
      <rect class="n-plain" x="20" y="30" width="300" height="230" rx="6" />
      <rect class="n" x="50" y="56" width="120" height="24" rx="3" />
      <text class="t-xs" x="110" y="68">İade süresi</text>
      <circle class="dot" cx="38" cy="68" r="9" />
      <text class="t-xs t-b t-danger" x="38" y="68">1</text>
      <rect class="n" x="50" y="100" width="120" height="24" rx="3" />
      <text class="t-xs" x="110" y="112">14 gündür. Ürün</text>
      <circle class="dot" cx="38" cy="112" r="9" />
      <text class="t-xs t-b t-danger" x="38" y="112">3</text>
      <rect class="n" x="50" y="144" width="120" height="24" rx="3" />
      <text class="t-xs" x="110" y="156">kullanılmamış olmalı.</text>
      <circle class="dot" cx="38" cy="156" r="9" />
      <text class="t-xs t-b t-danger" x="38" y="156">5</text>
      <rect class="n" x="190" y="56" width="120" height="24" rx="3" />
      <text class="t-xs" x="250" y="68">Hasarlı ürünü</text>
      <circle class="dot" cx="178" cy="68" r="9" />
      <text class="t-xs t-b t-danger" x="178" y="68">2</text>
      <rect class="n" x="190" y="100" width="120" height="24" rx="3" />
      <text class="t-xs" x="250" y="112">48 saat içinde</text>
      <circle class="dot" cx="178" cy="112" r="9" />
      <text class="t-xs t-b t-danger" x="178" y="112">4</text>
      <rect class="n" x="190" y="144" width="120" height="24" rx="3" />
      <text class="t-xs" x="250" y="156">bildirin.</text>
      <circle class="dot" cx="178" cy="156" r="9" />
      <text class="t-xs t-b t-danger" x="178" y="156">6</text>
      <rect class="n" x="115" y="222" width="110" height="26" rx="4" />
      <text class="t-xs" x="170" y="235">Sayfa 3 / 12</text>
      <circle class="dot" cx="103" cy="235" r="9" />
      <text class="t-xs t-b t-danger" x="103" y="235">7</text>

      <text class="t-sm t-b t-tip" x="550" y="18">Sütun sırası (doğru)</text>
      <rect class="n-plain" x="400" y="30" width="300" height="230" rx="6" />
      <rect class="n" x="430" y="56" width="120" height="24" rx="3" />
      <text class="t-xs" x="490" y="68">İade süresi</text>
      <circle class="dot" cx="418" cy="68" r="9" />
      <text class="t-xs t-b t-tip" x="418" y="68">1</text>
      <rect class="n" x="430" y="100" width="120" height="24" rx="3" />
      <text class="t-xs" x="490" y="112">14 gündür. Ürün</text>
      <circle class="dot" cx="418" cy="112" r="9" />
      <text class="t-xs t-b t-tip" x="418" y="112">2</text>
      <rect class="n" x="430" y="144" width="120" height="24" rx="3" />
      <text class="t-xs" x="490" y="156">kullanılmamış olmalı.</text>
      <circle class="dot" cx="418" cy="156" r="9" />
      <text class="t-xs t-b t-tip" x="418" y="156">3</text>
      <rect class="n" x="570" y="56" width="120" height="24" rx="3" />
      <text class="t-xs" x="630" y="68">Hasarlı ürünü</text>
      <circle class="dot" cx="558" cy="68" r="9" />
      <text class="t-xs t-b t-tip" x="558" y="68">4</text>
      <rect class="n" x="570" y="100" width="120" height="24" rx="3" />
      <text class="t-xs" x="630" y="112">48 saat içinde</text>
      <circle class="dot" cx="558" cy="112" r="9" />
      <text class="t-xs t-b t-tip" x="558" y="112">5</text>
      <rect class="n" x="570" y="144" width="120" height="24" rx="3" />
      <text class="t-xs" x="630" y="156">bildirin.</text>
      <circle class="dot" cx="558" cy="156" r="9" />
      <text class="t-xs t-b t-tip" x="558" y="156">6</text>
      <rect class="n-ghost" x="495" y="222" width="110" height="26" rx="4" />
      <text class="t-xs t-muted" x="550" y="235">Sayfa 3 / 12</text>
      <text class="t-xs t-muted" x="550" y="206">alt bilgi: ayrı tutulur</text>
    </svg>
  </DiagramFrame>
</template>
