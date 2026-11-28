<template>
  <DiagramFrame caption="Llama 3 8B'nin yaklaşık 8,03 milyar parametresinin nerede durduğu. Değerler, Meta'nın yayımladığı yapılandırmadan (128.256 token'lık sözlük, 4.096 gizli boyut, 32 blok) hesaplandı. Parametrelerin büyük çoğunluğu bloklardadır; gömme tablosu ve çıktı başlığı birlikte yaklaşık yüzde 13 tutar.">
    <svg viewBox="0 0 720 210" role="img" aria-labelledby="lmc2-title lmc2-desc">
      <title id="lmc2-title">Llama 3 8B'de parametrelerin dağılımı</title>
      <desc id="lmc2-desc">Üç yatay çubuk. Gömme tablosu 0,53 milyar parametreyle yüzde 6,5; 32 Transformer bloğu 6,98 milyar parametreyle yüzde 86,9; çıktı başlığı 0,53 milyar parametreyle yüzde 6,5.</desc>

      <text class="t-sm t-end" x="170" y="40">Gömme tablosu</text>
      <rect class="n-info" x="182" y="26" width="33" height="28" rx="3" />
      <text class="t-sm t-start" x="225" y="40">0,53 milyar · %6,5</text>

      <text class="t-sm t-end" x="170" y="90">32 Transformer bloğu</text>
      <rect class="n-accent" x="182" y="76" width="440" height="28" rx="3" />
      <text class="t-sm t-b t-on-accent" x="402" y="90">6,98 milyar · %86,9</text>

      <text class="t-sm t-end" x="170" y="140">Çıktı başlığı</text>
      <rect class="n-info" x="182" y="126" width="33" height="28" rx="3" />
      <text class="t-sm t-start" x="225" y="140">0,53 milyar · %6,5</text>

      <path class="l-axis" d="M182 18 V164" />
      <text class="t-xs t-muted" x="402" y="188">toplam: 8.030.261.248 parametre (yaklaşık 8 milyar, adındaki "8B")</text>
    </svg>
  </DiagramFrame>
</template>
