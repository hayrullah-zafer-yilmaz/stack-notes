<template>
  <DiagramFrame caption="Beş tür cevap ve cevap ilgisinin onlara verdiği puan. Ölçü konu dışı ve kaçamak cevapları doğru biçimde düşük puanlar. Ama yanlış bilgi içeren odaklı bir cevaba yüksek puan verir, cevapsız sorudaki doğru reti cezalandırır ve soruyu tekrar eden cevap, soru ile cevabın doğrudan benzerliğini şişirir (yıldızlı değer). Sağ sütun, bu kör noktaları hangi ölçünün kapattığını gösterir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r13m-title r13m-desc">
      <title id="r13m-title">Cevap ilgisinin doğru ve yanlış kararları</title>
      <desc id="r13m-desc">Beş satırlık bir tablo. Doğru ve odaklı cevap: ilgi yüksek, karar doğru. Yanlış ama konuyla ilgili cevap: ilgi yüksek, karar yanlış; doğruluk ölçüsü yakalar. Konu dışı cevap: ilgi düşük, karar doğru. Cevapsız soruda doğru ret: ilgi sıfır, karar yanlış; ret oranları ayrıca izlenir. Soruyu tekrar eden cevap: doğrudan benzerlik yüksek, karar yanlış; hakem ve kaçamaklık denetimi yakalar.</desc>

      <text class="t-xs t-b t-muted t-start" x="20" y="22">cevap türü</text>
      <text class="t-xs t-b t-muted" x="330" y="22">cevap ilgisi</text>
      <text class="t-xs t-b t-muted" x="440" y="22">doğru mu?</text>
      <text class="t-xs t-b t-muted t-start" x="510" y="22">kim yakalar?</text>

      <rect class="n" x="14" y="36" width="692" height="44" rx="6" />
      <text class="t-sm t-start" x="24" y="58">Doğru ve odaklı</text>
      <text class="t-sm t-b" x="330" y="58">yüksek</text>
      <text class="t-sm t-b t-tip" x="440" y="58">evet</text>
      <text class="t-xs t-muted t-start" x="510" y="58">–</text>

      <rect class="n-warn" x="14" y="86" width="692" height="44" rx="6" />
      <text class="t-sm t-start t-on-warn" x="24" y="108">Yanlış ama konuyla ilgili</text>
      <text class="t-sm t-b t-on-warn" x="330" y="108">yüksek</text>
      <text class="t-sm t-b t-on-warn" x="440" y="108">hayır</text>
      <text class="t-xs t-start t-on-warn" x="510" y="108">doğruluk, sadakat</text>

      <rect class="n" x="14" y="136" width="692" height="44" rx="6" />
      <text class="t-sm t-start" x="24" y="158">Konu dışı ya da kaçamak</text>
      <text class="t-sm t-b" x="330" y="158">düşük</text>
      <text class="t-sm t-b t-tip" x="440" y="158">evet</text>
      <text class="t-xs t-muted t-start" x="510" y="158">–</text>

      <rect class="n-warn" x="14" y="186" width="692" height="44" rx="6" />
      <text class="t-sm t-start t-on-warn" x="24" y="208">Cevapsız soruda "bilgi yok"</text>
      <text class="t-sm t-b t-on-warn" x="330" y="208">0</text>
      <text class="t-sm t-b t-on-warn" x="440" y="208">hayır</text>
      <text class="t-xs t-start t-on-warn" x="510" y="208">ret oranları, ayrı rapor</text>

      <rect class="n-warn" x="14" y="236" width="692" height="44" rx="6" />
      <text class="t-sm t-start t-on-warn" x="24" y="258">Soruyu tekrar eden</text>
      <text class="t-sm t-b t-on-warn" x="330" y="258">yüksek*</text>
      <text class="t-sm t-b t-on-warn" x="440" y="258">hayır</text>
      <text class="t-xs t-start t-on-warn" x="510" y="258">hakem, kaçamaklık denetimi</text>
    </svg>
  </DiagramFrame>
</template>
