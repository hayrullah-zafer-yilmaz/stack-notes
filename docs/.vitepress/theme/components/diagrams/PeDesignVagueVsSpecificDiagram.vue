<template>
  <DiagramFrame caption="Aynı destek e-postası için iki prompt ve temsili cevapları. Belirsiz prompt'ta uzunluğu, okuru ve biçimi model seçer; cevap insan için anlaşılır ama ekibin panosu ve programı için kullanışsızdır. Tasarlanmış prompt bu kararları açıkça verir ve cevap ölçütlerle denetlenebilir hale gelir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="pea4-title pea4-desc">
      <title id="pea4-title">Belirsiz prompt ile tasarlanmış prompt</title>
      <desc id="pea4-desc">Solda belirsiz prompt: "Bu e-postayı özetle." Altında uzun, giriş cümlesiyle başlayan, sipariş numarası olmayan temsili bir cevap. Sağda tasarlanmış prompt: okur, uzunluk, zorunlu bilgi ve son satır biçimi yazılı. Altında iki cümlelik, sipariş numaralı ve aciliyet satırlı temsili bir cevap.</desc>

      <rect class="n-warn" x="20" y="20" width="330" height="96" rx="6" />
      <text class="t-sm t-b t-on-warn" x="185" y="42">Belirsiz prompt</text>
      <text class="t-xs t-mono t-on-warn" x="185" y="74">Bu e-postayı özetle.</text>

      <rect class="n-tip" x="370" y="20" width="330" height="96" rx="6" />
      <text class="t-sm t-b t-on-tip" x="535" y="42">Tasarlanmış prompt</text>
      <text class="t-xs t-on-tip" x="535" y="64">Okur: destek ekibinin panosu.</text>
      <text class="t-xs t-on-tip" x="535" y="80">En fazla 2 cümle, sipariş no zorunlu.</text>
      <text class="t-xs t-on-tip" x="535" y="96">Son satır: Aciliyet: Yüksek/Orta/Düşük</text>

      <rect class="n" x="20" y="136" width="330" height="144" rx="6" />
      <text class="t-xs t-muted" x="185" y="156">temsili cevap</text>
      <text class="t-xs t-start" x="36" y="184">Elbette! Müşterimiz siparişinin kargoda</text>
      <text class="t-xs t-start" x="36" y="202">beklediğini söylüyor. Cumartesi bir</text>
      <text class="t-xs t-start" x="36" y="220">düğünü var. Elbiseye o gün ihtiyacı var.</text>
      <text class="t-xs t-start" x="36" y="238">Yardım istiyor.</text>
      <text class="t-xs t-b t-warn" x="185" y="264">5 cümle, sipariş no yok, aciliyet yok</text>

      <rect class="n" x="370" y="136" width="330" height="144" rx="6" />
      <text class="t-xs t-muted" x="535" y="156">temsili cevap</text>
      <text class="t-xs t-start" x="386" y="184">Müşterinin 482913 numaralı siparişi üç</text>
      <text class="t-xs t-start" x="386" y="202">gündür kargoda bekliyor. Ürün cumartesi</text>
      <text class="t-xs t-start" x="386" y="220">günkü düğün için gerekli.</text>
      <text class="t-xs t-mono t-start" x="386" y="238">Aciliyet: Yüksek</text>
      <text class="t-xs t-b t-tip" x="535" y="264">4 ölçütün 4'ü sağlandı</text>
    </svg>
  </DiagramFrame>
</template>
