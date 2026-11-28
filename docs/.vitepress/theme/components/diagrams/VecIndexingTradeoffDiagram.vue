<template>
  <DiagramFrame caption="Her vektör indeksi üç hedef arasında bir yer seçer: gerçek en yakın komşuları bulmak (duyarlılık), hızlı cevap vermek (düşük gecikme) ve az bellek kullanmak. Düz indeks duyarlılıktan hiç vazgeçmez ama her sorguda bütün vektörlere bakar. HNSW hız için fazladan bellek harcar. Nicemleme belleği küçültür ama biraz duyarlılık kaybettirir. Konumlar kabacadır; her indeksin ayarları onu üçgen içinde kaydırır.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="vce3-title vce3-desc">
      <title id="vce3-title">Duyarlılık, gecikme ve bellek üçgeni</title>
      <desc id="vce3-desc">Bir üçgenin köşelerinde duyarlılık, düşük gecikme ve az bellek yazıyor. Duyarlılık ile düşük gecikme arasındaki kenarda HNSW, duyarlılık ile az bellek arasındaki kenarda düz indeks, düşük gecikme ile az bellek arasındaki kenarda IVF-PQ, ortada IVF bulunuyor.</desc>

      <path class="l-axis" d="M360 50 L140 280 L580 280 Z" />

      <rect class="n-tip" x="290" y="14" width="140" height="32" rx="6" />
      <text class="t-sm t-b t-on-tip" x="360" y="30">Duyarlılık</text>
      <rect class="n-info" x="40" y="284" width="160" height="32" rx="6" />
      <text class="t-sm t-b t-on-info" x="120" y="300">Düşük gecikme</text>
      <rect class="n-warn" x="520" y="284" width="160" height="32" rx="6" />
      <text class="t-sm t-b t-on-warn" x="600" y="300">Az bellek</text>

      <circle class="dot-accent" cx="250" cy="165" r="6" />
      <rect class="n" x="60" y="140" width="170" height="50" rx="6" />
      <text class="t-sm t-b" x="145" y="158">HNSW</text>
      <text class="t-xs t-muted" x="145" y="176">hızlı, ama çizge bellek ister</text>

      <circle class="dot-accent" cx="470" cy="165" r="6" />
      <rect class="n" x="490" y="140" width="190" height="50" rx="6" />
      <text class="t-sm t-b" x="585" y="158">Düz indeks</text>
      <text class="t-xs t-muted" x="585" y="176">kesin, ama her şeye bakar</text>

      <circle class="dot-accent" cx="360" cy="280" r="6" />
      <text class="t-sm t-b" x="360" y="300">IVF-PQ</text>
      <text class="t-xs t-muted" x="360" y="318">küçük ve hızlı, biraz kayıp</text>

      <circle class="dot-accent" cx="360" cy="205" r="6" />
      <text class="t-sm t-b" x="360" y="183">IVF</text>
      <text class="t-xs t-muted" x="360" y="227">ayarla kaydırılır</text>
    </svg>
  </DiagramFrame>
</template>
