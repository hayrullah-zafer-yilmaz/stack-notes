<template>
  <DiagramFrame caption="Anlamsal getirme konuyu bulur. Soruda cevabı değiştiren kesin bir ayrıntı varsa, o ayrıntıya başka bir mekanizma bakar: kod ve adlar için sözcük eşleşmesi, sayı ve tarihler için sorudan çıkarılan değerle üst veri filtresi, olumsuzluk için soruyu ve parçayı birlikte okuyan bir yeniden sıralayıcı. Böyle bir ayrıntı yoksa anlamsal getirme tek başına yeterlidir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r02n-title r02n-desc">
      <title id="r02n-title">Kesin ayrıntıya göre getirmeyi tamamlamak</title>
      <desc id="r02n-desc">Solda soru kutusu, ondan soruda kesin bir ayrıntı var mı kararına bir ok. Karardan sağdaki dört kutuya ok çıkar. Birinci: kod ya da ad, anahtar sözcük araması ya da hibrit getirme. İkinci: sayı ya da tarih, ayrıntıyı çıkar ve üst veriyle filtrele. Üçüncü: olumsuzluk, iki parçayı da aday kümesinde tut ve yeniden sıralayıcıya bırak. Dördüncü: ayrıntı yok, anlamsal getirme tek başına yeter.</desc>
      <defs>
        <marker id="r02n-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="120" width="90" height="50" rx="8" />
      <text class="t-sm t-b" x="55" y="145">Soru</text>
      <path class="l" d="M100 145 H126" marker-end="url(#r02n-ah)" />

      <rect class="n-warn" x="130" y="110" width="150" height="70" rx="8" />
      <text class="t-sm t-b t-on-warn" x="205" y="138">Soruda kesin bir</text>
      <text class="t-sm t-b t-on-warn" x="205" y="158">ayrıntı var mı?</text>

      <path class="l" d="M280 130 L346 47" marker-end="url(#r02n-ah)" />
      <path class="l" d="M280 140 L346 113" marker-end="url(#r02n-ah)" />
      <path class="l" d="M280 150 L346 179" marker-end="url(#r02n-ah)" />
      <path class="l" d="M280 160 L346 245" marker-end="url(#r02n-ah)" />

      <rect class="n-info" x="350" y="20" width="360" height="54" rx="8" />
      <text class="t-sm t-b t-on-info" x="530" y="42">Kod ya da ad: VPN-4021</text>
      <text class="t-xs t-on-info" x="530" y="62">anahtar sözcük araması ya da hibrit getirme</text>

      <rect class="n-info" x="350" y="86" width="360" height="54" rx="8" />
      <text class="t-sm t-b t-on-info" x="530" y="108">Sayı ya da tarih: 3 yıl, geçen ay</text>
      <text class="t-xs t-on-info" x="530" y="128">ayrıntıyı sorudan çıkar, üst veriyle filtrele</text>

      <rect class="n-info" x="350" y="152" width="360" height="54" rx="8" />
      <text class="t-sm t-b t-on-info" x="530" y="174">Olumsuzluk: çalışamaz</text>
      <text class="t-xs t-on-info" x="530" y="194">iki parçayı da adaylarda tut, yeniden sıralayıcıya bırak</text>

      <rect class="n-tip" x="350" y="218" width="360" height="54" rx="8" />
      <text class="t-sm t-b t-on-tip" x="530" y="240">Ayrıntı yok: konu sorusu</text>
      <text class="t-xs t-on-tip" x="530" y="260">anlamsal getirme tek başına yeter</text>
    </svg>
  </DiagramFrame>
</template>
