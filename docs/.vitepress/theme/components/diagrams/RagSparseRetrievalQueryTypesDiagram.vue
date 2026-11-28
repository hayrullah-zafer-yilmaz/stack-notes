<template>
  <DiagramFrame caption="Aynı test kümesinde yoğun getirici ile BM25'in soru türlerine göre sonuçları (k = 3, sahte LLM). Toplamlar birbirine yakın, ama iki getirici farklı soruları kurtarıyor: yoğun getirme eş anlamlıyı, BM25 kodu, adı ve kapsam dışı soruyu. Türkçe ekli soruyu ikisi de kaçırıyor.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="r07c-title r07c-desc">
      <title id="r07c-title">Soru türüne göre yoğun ve seyrek getirme</title>
      <desc id="r07c-desc">Beş satırlı bir tablo. Satırlar soru türleri: eş anlamlı, kod, özel ad, Türkçe ek, kapsam dışı. İki sütun: yoğun getirme ve seyrek getirme. Eş anlamlıda yoğun başarılı, seyrek başarısız. Kodda yoğun kısmen başarılı, doğru parça ikinci sırada; seyrek başarılı. Özel adda ve kapsam dışı soruda yoğun başarısız, seyrek başarılı. Türkçe ekte ikisi de başarısız.</desc>

      <text class="t-sm t-b t-start" x="30" y="30">Soru türü</text>
      <text class="t-sm t-b" x="410" y="30">Yoğun getirme</text>
      <text class="t-sm t-b" x="605" y="30">Seyrek (BM25)</text>

      <rect class="n" x="20" y="50" width="290" height="40" rx="6" />
      <text class="t-sm t-b t-start" x="30" y="70">Eş anlamlı</text>
      <text class="t-xs t-mono t-muted t-start" x="140" y="70">tatil ↔ yıllık izin</text>
      <rect class="n-tip" x="320" y="50" width="180" height="40" rx="6" />
      <text class="t-xs t-on-tip" x="410" y="70">✓ izin parçası geldi</text>
      <rect class="n-danger" x="510" y="50" width="190" height="40" rx="6" />
      <text class="t-xs t-on-danger" x="605" y="70">✗ "gün" yanlış eşleşti</text>

      <rect class="n" x="20" y="96" width="290" height="40" rx="6" />
      <text class="t-sm t-b t-start" x="30" y="116">Kod</text>
      <text class="t-xs t-mono t-muted t-start" x="140" y="116">E-4021 ↔ E-4012</text>
      <rect class="n-warn" x="320" y="96" width="180" height="40" rx="6" />
      <text class="t-xs t-on-warn" x="410" y="116">~ doğru parça 2. sırada</text>
      <rect class="n-tip" x="510" y="96" width="190" height="40" rx="6" />
      <text class="t-xs t-on-tip" x="605" y="116">✓ "4021" tek parçada</text>

      <rect class="n" x="20" y="142" width="290" height="40" rx="6" />
      <text class="t-sm t-b t-start" x="30" y="162">Özel ad</text>
      <text class="t-xs t-mono t-muted t-start" x="140" y="162">Selin Aydın kimdir?</text>
      <rect class="n-danger" x="320" y="142" width="180" height="40" rx="6" />
      <text class="t-xs t-on-danger" x="410" y="162">✗ hiçbir şey gelmedi</text>
      <rect class="n-tip" x="510" y="142" width="190" height="40" rx="6" />
      <text class="t-xs t-on-tip" x="605" y="162">✓ nadir terimler eşleşti</text>

      <rect class="n" x="20" y="188" width="290" height="40" rx="6" />
      <text class="t-sm t-b t-start" x="30" y="208">Türkçe ek</text>
      <text class="t-xs t-mono t-muted t-start" x="140" y="208">faturalarımı ↔ faturaları</text>
      <rect class="n-danger" x="320" y="188" width="180" height="40" rx="6" />
      <text class="t-xs t-on-danger" x="410" y="208">✗ konu doğru, parça yanlış</text>
      <rect class="n-danger" x="510" y="188" width="190" height="40" rx="6" />
      <text class="t-xs t-on-danger" x="605" y="208">✗ ek yüzünden eşleşme yok</text>

      <rect class="n" x="20" y="234" width="290" height="40" rx="6" />
      <text class="t-sm t-b t-start" x="30" y="254">Kapsam dışı</text>
      <text class="t-xs t-mono t-muted t-start" x="140" y="254">Otopark ücreti?</text>
      <rect class="n-danger" x="320" y="234" width="180" height="40" rx="6" />
      <text class="t-xs t-on-danger" x="410" y="254">✗ ilgisiz parçayla cevap</text>
      <rect class="n-tip" x="510" y="234" width="190" height="40" rx="6" />
      <text class="t-xs t-on-tip" x="605" y="254">✓ eşleşme yok → "YOK"</text>

      <text class="t-xs t-muted" x="360" y="294">Sekiz soruluk test kümesinin tamamında: yoğun 5/8, seyrek 6/8 doğru cevap.</text>
    </svg>
  </DiagramFrame>
</template>
