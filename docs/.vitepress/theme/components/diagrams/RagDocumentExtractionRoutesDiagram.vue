<template>
  <DiagramFrame caption="Sayfa türüne göre üç yol. Metin katmanı olan sayfalar doğrudan ayrıştırılır. Metin katmanı olmayan taranmış sayfalar OCR'dan ya da bir görüntü modelinden geçer ve güveni düşük sonuçlar insana gönderilir. Tablo, form ve görseller için yapı tanıma ya da alan çıkarma yapılır ve sonuç, toplamlar ya da kontrol basamakları gibi kurallarla doğrulanır. Bir belgenin farklı sayfaları farklı yollardan geçebilir.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r03m-title r03m-desc">
      <title id="r03m-title">Bilgi çıkarmada üç yol</title>
      <desc id="r03m-desc">Solda sayfayı sınıflandır kutusu. Ondan üç satıra ok çıkar. Birinci satır: metinli sayfa, ayrıştır, normalleştir. İkinci satır: taranmış sayfa, OCR ya da görüntü modeli, güven düşükse inceleme. Üçüncü satır: tablo, form ya da görsel, yapı tanıma ve alan çıkarma, kuralla doğrula.</desc>
      <defs>
        <marker id="r03m-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="10" y="100" width="120" height="70" rx="8" />
      <text class="t-sm t-b" x="70" y="126">Sayfayı</text>
      <text class="t-sm t-b" x="70" y="144">sınıflandır</text>

      <path class="l" d="M130 125 L166 55" marker-end="url(#r03m-ah)" />
      <path class="l" d="M130 135 H166" marker-end="url(#r03m-ah)" />
      <path class="l" d="M130 145 L166 215" marker-end="url(#r03m-ah)" />

      <rect class="n-info" x="170" y="30" width="150" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="245" y="48">Metinli sayfa</text>
      <text class="t-xs t-on-info" x="245" y="66">metin katmanı var</text>
      <path class="l" d="M320 55 H341" marker-end="url(#r03m-ah)" />
      <rect class="n-accent" x="345" y="30" width="170" height="50" rx="8" />
      <text class="t-sm t-b t-on-accent" x="430" y="48">Ayrıştır</text>
      <text class="t-xs t-on-accent" x="430" y="66">17.23</text>
      <path class="l" d="M515 55 H536" marker-end="url(#r03m-ah)" />
      <rect class="n-tip" x="540" y="30" width="170" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="625" y="48">Normalleştir</text>
      <text class="t-xs t-on-tip" x="625" y="66">17.25</text>

      <rect class="n-info" x="170" y="110" width="150" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="245" y="128">Taranmış sayfa</text>
      <text class="t-xs t-on-info" x="245" y="146">yalnızca görüntü</text>
      <path class="l" d="M320 135 H341" marker-end="url(#r03m-ah)" />
      <rect class="n-accent" x="345" y="110" width="170" height="50" rx="8" />
      <text class="t-sm t-b t-on-accent" x="430" y="128">OCR</text>
      <text class="t-xs t-on-accent" x="430" y="146">ya da görüntü modeli</text>
      <path class="l" d="M515 135 H536" marker-end="url(#r03m-ah)" />
      <rect class="n-warn" x="540" y="110" width="170" height="50" rx="8" />
      <text class="t-sm t-b t-on-warn" x="625" y="128">Güven denetimi</text>
      <text class="t-xs t-on-warn" x="625" y="146">düşükse insana gönder</text>

      <rect class="n-info" x="170" y="190" width="150" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="245" y="208">Tablo, form, görsel</text>
      <text class="t-xs t-on-info" x="245" y="226">yapısı önemli</text>
      <path class="l" d="M320 215 H341" marker-end="url(#r03m-ah)" />
      <rect class="n-accent" x="345" y="190" width="170" height="50" rx="8" />
      <text class="t-sm t-b t-on-accent" x="430" y="208">Yapı tanıma</text>
      <text class="t-xs t-on-accent" x="430" y="226">hücre, alan, açıklama</text>
      <path class="l" d="M515 215 H536" marker-end="url(#r03m-ah)" />
      <rect class="n-tip" x="540" y="190" width="170" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="625" y="208">Kuralla doğrula</text>
      <text class="t-xs t-on-tip" x="625" y="226">toplam, IBAN, tarih</text>

      <text class="t-xs t-muted" x="430" y="260">Aynı belgenin sayfaları farklı yollardan geçebilir.</text>
    </svg>
  </DiagramFrame>
</template>
