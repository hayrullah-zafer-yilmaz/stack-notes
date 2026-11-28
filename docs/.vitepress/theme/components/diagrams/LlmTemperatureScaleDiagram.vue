<template>
  <DiagramFrame caption="Sıcaklık ölçeği ve kaba kullanım aralıkları. 0'a yakın değerler aynı soruya hep aynı cevabı vermeye yaklaşır, yüksek değerler daha çeşitli ama daha riskli metin üretir. Aralıklar genel kurallardır, kesin değerler değildir; en iyi değer modele ve göreve göre değişir. Ölçeğin 0 ile 2 arası olması OpenAI ve Gemini API'lerinin aralığıdır.">
    <svg viewBox="0 0 720 226" role="img" aria-labelledby="lmg6-title lmg6-desc">
      <title id="lmg6-title">Sıcaklık ölçeği ve görevlere göre kaba aralıklar</title>
      <desc id="lmg6-desc">0'dan 2'ye uzanan yatay bir eksen. 0 noktasında açgözlü, 1 noktasında modelin kendi dağılımı yazar. Altta dört kutu: 0 ile 0.3 arası bilgi çıkarma, sınıflandırma ve kod; 0.5 ile 1.0 arası sohbet, özet ve genel yazı; 1.0 ile 1.3 arası beyin fırtınası ve öykü; 1.5 üstü tutarsızlık riski artar.</desc>
      <text class="t-xs t-muted t-start" x="60" y="24">keskin, tekrarlanabilir</text>
      <text class="t-xs t-muted t-end" x="660" y="24">düz, rastgele</text>
      <path class="l-axis" d="M60 70 H660" />
      <path class="l" d="M60 64 V76" />
      <text class="t-sm t-muted" x="60" y="92">0</text>
      <path class="l" d="M210 64 V76" />
      <text class="t-sm t-muted" x="210" y="92">0.5</text>
      <path class="l" d="M360 64 V76" />
      <text class="t-sm t-muted" x="360" y="92">1</text>
      <path class="l" d="M510 64 V76" />
      <text class="t-sm t-muted" x="510" y="92">1.5</text>
      <path class="l" d="M660 64 V76" />
      <text class="t-sm t-muted" x="660" y="92">2</text>
      <circle class="dot-accent" cx="60" cy="70" r="5" />
      <text class="t-xs t-b t-accent t-start" x="64" y="48">T = 0: açgözlü</text>
      <circle class="dot-accent" cx="360" cy="70" r="5" />
      <text class="t-xs t-b t-accent" x="360" y="48">T = 1: modelin kendi dağılımı</text>
      <path class="l-tip" d="M60 112 H150" />
      <path class="l l-thin" d="M105 112 V136" />
      <rect class="n-tip" x="40" y="140" width="140" height="72" rx="6" />
      <text class="t-sm t-b t-on-tip" x="110" y="158">0 – 0.3</text>
      <text class="t-xs t-on-tip" x="110" y="178">bilgi çıkarma,</text>
      <text class="t-xs t-on-tip" x="110" y="196">sınıflandırma, kod</text>
      <path class="l-info" d="M210 112 H360" />
      <path class="l l-thin" d="M285 112 V136" />
      <rect class="n-info" x="195" y="140" width="140" height="72" rx="6" />
      <text class="t-sm t-b t-on-info" x="265" y="158">0.5 – 1.0</text>
      <text class="t-xs t-on-info" x="265" y="178">sohbet, özet,</text>
      <text class="t-xs t-on-info" x="265" y="196">genel yazı</text>
      <path class="l-accent" d="M360 112 H450" />
      <path class="l l-thin" d="M405 112 V136" />
      <rect class="n-accent" x="350" y="140" width="140" height="72" rx="6" />
      <text class="t-sm t-b t-on-accent" x="420" y="158">1.0 – 1.3</text>
      <text class="t-xs t-on-accent" x="420" y="178">beyin fırtınası,</text>
      <text class="t-xs t-on-accent" x="420" y="196">öykü</text>
      <path class="l-warn" d="M510 112 H660" />
      <path class="l l-thin" d="M585 112 V136" />
      <rect class="n-warn" x="505" y="140" width="175" height="72" rx="6" />
      <text class="t-sm t-b t-on-warn" x="592.5" y="158">1.5 üstü</text>
      <text class="t-xs t-on-warn" x="592.5" y="178">tutarsızlık</text>
      <text class="t-xs t-on-warn" x="592.5" y="196">riski artar</text>
    </svg>
  </DiagramFrame>
</template>
