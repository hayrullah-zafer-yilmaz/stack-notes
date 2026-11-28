<template>
  <DiagramFrame caption="Cümle düzeyinde bağlam ilgisi, bağlamdaki ilgili cümlelerin oranıdır. Odaklı parça tam puan alır. Aynı cevap cümlesini taşıyan uzun parça, üç ilgisiz cümle yüzünden 0,25'e düşer. Soruyla ilgili ama iade süresini hiç söylemeyen bağlam ise yine tam puan alır: ilgi, cevabın bağlamda olduğunu göstermez.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r13j-title r13j-desc">
      <title id="r13j-title">Cümle düzeyinde bağlam ilgisi: üç bağlam</title>
      <desc id="r13j-desc">Soru: ürün iadesi kaç gün içinde yapılabilir? Üç bağlam yan yana. Odaklı parçada tek cümle var ve ilgili; puan 1,00. Uzun parçada dört cümle var, yalnızca ilki ilgili; puan 0,25. Cevapsız ama ilgili bağlamda iki cümle var, ikisi de ilgili ama iade süresi yok; puan 1,00.</desc>

      <text class="t-sm t-b" x="360" y="20">Soru: "Ürün iadesi kaç gün içinde yapılabilir?"</text>

      <text class="t-sm t-b" x="125" y="52">Odaklı parça</text>
      <rect class="n-tip" x="20" y="66" width="210" height="34" rx="6" />
      <text class="t-xs t-on-tip" x="125" y="83">14 gün içinde ücretsiz iade</text>
      <text class="t-lg t-tip" x="125" y="250">1 / 1 = 1,00</text>

      <text class="t-sm t-b" x="360" y="52">Uzun parça</text>
      <rect class="n-tip" x="255" y="66" width="210" height="34" rx="6" />
      <text class="t-xs t-on-tip" x="360" y="83">14 gün içinde ücretsiz iade</text>
      <rect class="n" x="255" y="106" width="210" height="34" rx="6" />
      <text class="t-xs t-muted" x="360" y="123">şirket 2010'da kuruldu</text>
      <rect class="n" x="255" y="146" width="210" height="34" rx="6" />
      <text class="t-xs t-muted" x="360" y="163">mağaza saatleri</text>
      <rect class="n" x="255" y="186" width="210" height="34" rx="6" />
      <text class="t-xs t-muted" x="360" y="203">kampanyalar her ay yenilenir</text>
      <text class="t-lg t-warn" x="360" y="250">1 / 4 = 0,25</text>

      <text class="t-sm t-b" x="595" y="52">Cevapsız ama ilgili</text>
      <rect class="n-tip" x="490" y="66" width="210" height="34" rx="6" />
      <text class="t-xs t-on-tip" x="595" y="83">iade sipariş sayfasından yapılır</text>
      <rect class="n-tip" x="490" y="106" width="210" height="34" rx="6" />
      <text class="t-xs t-on-tip" x="595" y="123">orijinal kutusunda gönderilir</text>
      <text class="t-lg t-tip" x="595" y="250">2 / 2 = 1,00</text>
      <text class="t-xs t-b t-danger" x="595" y="276">ama süre hiç yazmıyor</text>

      <text class="t-xs t-b t-warn" x="360" y="276">cevap var, puan düşük</text>
    </svg>
  </DiagramFrame>
</template>
