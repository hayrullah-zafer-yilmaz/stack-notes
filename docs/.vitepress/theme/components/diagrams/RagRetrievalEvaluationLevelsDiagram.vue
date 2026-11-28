<template>
  <DiagramFrame caption="Aynı sıralama, iki etiket düzeyi. Cevap yalnızca iade#2 parçasında. Parça düzeyinde ilk isabet 4. sırada olduğu için ilk 3'te isabet yok. Belge düzeyinde ise aynı belgeden gelen iade#1 ve iade#3 de ilgili sayılır ve ilk sonuç isabet olur; oysa bu iki parça cevabı taşımaz ve modele hiçbir şey kazandırmaz.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="r13d-title r13d-desc">
      <title id="r13d-title">Parça düzeyinde ve belge düzeyinde ilgi</title>
      <desc id="r13d-desc">Bir soru için getiricinin beş parçalık sıralaması. Yalnızca dördüncü sıradaki iade#2 parçası cevabı taşır. Parça düzeyi sütununda yalnızca dördüncü satır işaretli. Belge düzeyi sütununda iade belgesinden gelen birinci, ikinci ve dördüncü satırlar işaretli. Üçüncü satırın altındaki kesik çizgi ilk üç sınırını gösterir. Altta isabet@3 sonucu: parça düzeyinde yok, belge düzeyinde var.</desc>

      <text class="t-sm t-b t-start" x="20" y="22">Soru: "İade kargo kodunu nereden bulurum?"</text>

      <text class="t-xs t-b t-muted" x="40" y="56">sıra</text>
      <text class="t-xs t-b t-muted t-start" x="80" y="56">getirilen parça</text>
      <text class="t-xs t-b t-muted" x="460" y="56">parça düzeyi</text>
      <text class="t-xs t-b t-muted" x="625" y="56">belge düzeyi</text>

      <text class="t-sm" x="40" y="86">1</text>
      <rect class="n" x="70" y="70" width="320" height="32" rx="6" />
      <text class="t-xs t-mono t-start" x="82" y="86">iade#1</text>
      <text class="t-xs t-muted t-start" x="150" y="86">14 gün içinde ücretsiz iade</text>
      <text class="t-sm t-muted" x="460" y="86">–</text>
      <text class="t-sm t-b t-warn" x="625" y="86">ilgili</text>

      <text class="t-sm" x="40" y="126">2</text>
      <rect class="n" x="70" y="110" width="320" height="32" rx="6" />
      <text class="t-xs t-mono t-start" x="82" y="126">iade#3</text>
      <text class="t-xs t-muted t-start" x="150" y="126">hasarlı ürün için fotoğraf</text>
      <text class="t-sm t-muted" x="460" y="126">–</text>
      <text class="t-sm t-b t-warn" x="625" y="126">ilgili</text>

      <text class="t-sm" x="40" y="166">3</text>
      <rect class="n" x="70" y="150" width="320" height="32" rx="6" />
      <text class="t-xs t-mono t-start" x="82" y="166">kargo#1</text>
      <text class="t-xs t-muted t-start" x="150" y="166">1-2 iş gününde kargoya verilir</text>
      <text class="t-sm t-muted" x="460" y="166">–</text>
      <text class="t-sm t-muted" x="625" y="166">–</text>

      <path class="l l-dash" d="M20 192 H700" />
      <text class="t-xs t-muted t-end" x="700" y="204">ilk 3 sınırı</text>

      <text class="t-sm" x="40" y="230">4</text>
      <rect class="n-tip" x="70" y="214" width="320" height="32" rx="6" />
      <text class="t-xs t-mono t-start t-on-tip" x="82" y="230">iade#2</text>
      <text class="t-xs t-start t-on-tip" x="150" y="230">kargo kodu sipariş sayfasında</text>
      <text class="t-sm t-b t-tip" x="460" y="230">ilgili</text>
      <text class="t-sm t-b t-tip" x="625" y="230">ilgili</text>

      <text class="t-sm" x="40" y="270">5</text>
      <rect class="n" x="70" y="254" width="320" height="32" rx="6" />
      <text class="t-xs t-mono t-start" x="82" y="270">fatura#1</text>
      <text class="t-xs t-muted t-start" x="150" y="270">adres değişikliği</text>
      <text class="t-sm t-muted" x="460" y="270">–</text>
      <text class="t-sm t-muted" x="625" y="270">–</text>

      <text class="t-sm t-b t-start" x="70" y="310">isabet@3</text>
      <text class="t-sm t-b t-danger" x="460" y="310">yok (ilk isabet 4.)</text>
      <text class="t-sm t-b t-warn" x="625" y="310">var (ilk isabet 1.)</text>
    </svg>
  </DiagramFrame>
</template>
