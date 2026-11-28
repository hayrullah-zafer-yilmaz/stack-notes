<template>
  <DiagramFrame caption="Sadakat ve doğruluk iki ayrı eksendir. Sadakat cevabı getirilen bağlamla, doğruluk gerçekle ya da referans cevapla karşılaştırır. Sağ üst köşe hedeftir. Sol üst köşe sadakat ölçüsünün göremediği durumdur: bağlam yanlışsa, ona sadık bir cevap da yanlıştır. Sağ alt köşe ise doğru görünse de bağlama dayanmayan, bu yüzden güvenilmez bir cevaptır.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="r13h-title r13h-desc">
      <title id="r13h-title">Sadakat ve doğruluk: dört durum</title>
      <desc id="r13h-desc">İki eksenli bir tablo. Yatay eksen doğruluk: solda yanlış, sağda doğru. Dikey eksen sadakat: altta bağlama dayanmıyor, üstte dayanıyor. Sağ üst: ideal. Sol üst: bağlam yanlış, cevap ona sadık. Sağ alt: bağlamsız doğru, modelin kendi bilgisi. Sol alt: halüsinasyon.</desc>

      <text class="t-xs t-b t-muted" x="70" y="80">bağlama</text>
      <text class="t-xs t-b t-muted" x="70" y="96">dayanıyor</text>
      <text class="t-xs t-b t-muted" x="70" y="190">bağlama</text>
      <text class="t-xs t-b t-muted" x="70" y="206">dayanmıyor</text>
      <text class="t-sm t-b t-muted" x="70" y="30">sadakat</text>

      <text class="t-xs t-b t-muted" x="290" y="270">yanlış</text>
      <text class="t-xs t-b t-muted" x="555" y="270">doğru</text>
      <text class="t-sm t-b t-muted" x="422" y="294">doğruluk</text>

      <rect class="n-warn" x="160" y="36" width="260" height="104" rx="8" />
      <text class="t-sm t-b t-on-warn" x="290" y="62">Bağlam yanlış</text>
      <text class="t-xs t-on-warn" x="290" y="86">eski politika, zehirlenmiş belge</text>
      <text class="t-xs t-on-warn" x="290" y="104">sadakat yüksek, cevap yanlış</text>
      <text class="t-xs t-b t-on-warn" x="290" y="124">sadakat ölçüsü bunu görmez</text>

      <rect class="n-tip" x="428" y="36" width="260" height="104" rx="8" />
      <text class="t-sm t-b t-on-tip" x="558" y="62">İdeal</text>
      <text class="t-xs t-on-tip" x="558" y="86">doğru bağlam, sadık cevap</text>
      <text class="t-xs t-on-tip" x="558" y="104">her iddia bağlamda destekli</text>

      <rect class="n-danger" x="160" y="148" width="260" height="104" rx="8" />
      <text class="t-sm t-b t-on-danger" x="290" y="174">Halüsinasyon</text>
      <text class="t-xs t-on-danger" x="290" y="198">bağlamda olmayan ve yanlış</text>
      <text class="t-xs t-on-danger" x="290" y="216">uydurulmuş iddialar</text>

      <rect class="n-info" x="428" y="148" width="260" height="104" rx="8" />
      <text class="t-sm t-b t-on-info" x="558" y="174">Bağlamsız doğru</text>
      <text class="t-xs t-on-info" x="558" y="198">modelin kendi bilgisi ya da tahmin</text>
      <text class="t-xs t-on-info" x="558" y="216">bu sefer doğru, ama güvenilmez</text>
    </svg>
  </DiagramFrame>
</template>
