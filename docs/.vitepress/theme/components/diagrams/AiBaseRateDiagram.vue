<template>
  <DiagramFrame caption="Aynı problemi olasılık yerine kişi sayısıyla düşünmek işi kolaylaştırır. Hastalık 10.000 kişiden 100'ünde vardır. Test hastaların %90'ını yakalar ama sağlıklıların %5'ine de yanlışlıkla pozitif der. Sonuçta pozitif çıkan 585 kişinin yalnızca 90'ı gerçekten hastadır.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="yzb4-title yzb4-desc">
      <title id="yzb4-title">Taban oranı: pozitif test sonucunun gerçek anlamı</title>
      <desc id="yzb4-desc">Bir ağaç. En üstte 10.000 kişi vardır. Yüzde biri, yani 100 kişi hasta; 9.900 kişi sağlıklıdır. 100 hastanın 90'ı pozitif, 10'u negatif çıkar. 9.900 sağlıklı kişinin 495'i pozitif, 9.405'i negatif çıkar. Alttaki sonuç kutusu, pozitif çıkan 585 kişiden yalnızca 90'ının hasta olduğunu, yani yaklaşık yüzde 15 olduğunu söyler.</desc>

      <rect class="n-strong" x="285" y="20" width="150" height="44" rx="6" />
      <text class="t-b" x="360" y="42">10.000 kişi</text>

      <path class="l" d="M360 64 L180 110" />
      <path class="l" d="M360 64 L540 110" />
      <text class="t-xs t-muted t-end" x="258" y="80">%1</text>
      <text class="t-xs t-muted t-start" x="462" y="80">%99</text>

      <rect class="n-danger" x="105" y="110" width="150" height="44" rx="6" />
      <text class="t-b t-on-danger" x="180" y="132">100 hasta</text>

      <rect class="n" x="465" y="110" width="150" height="44" rx="6" />
      <text class="t-b" x="540" y="132">9.900 sağlıklı</text>

      <path class="l" d="M180 154 L100 200" />
      <path class="l" d="M180 154 L260 200" />
      <path class="l" d="M540 154 L460 200" />
      <path class="l" d="M540 154 L620 200" />
      <text class="t-xs t-muted t-end" x="132" y="172">%90 yakalar</text>
      <text class="t-xs t-muted t-start" x="228" y="172">%10 kaçırır</text>
      <text class="t-xs t-muted t-end" x="492" y="172">%5 yanlış alarm</text>
      <text class="t-xs t-muted t-start" x="588" y="172">%95</text>

      <rect class="n-warn" x="35" y="200" width="130" height="44" rx="6" />
      <text class="t-sm t-b t-on-warn" x="100" y="222">90 pozitif</text>

      <rect class="n" x="195" y="200" width="130" height="44" rx="6" />
      <text class="t-sm" x="260" y="222">10 negatif</text>

      <rect class="n-warn" x="395" y="200" width="130" height="44" rx="6" />
      <text class="t-sm t-b t-on-warn" x="460" y="222">495 pozitif</text>

      <rect class="n" x="555" y="200" width="130" height="44" rx="6" />
      <text class="t-sm" x="620" y="222">9.405 negatif</text>

      <rect class="n-accent" x="35" y="260" width="650" height="38" rx="6" />
      <text class="t-sm t-b t-on-accent" x="360" y="279">Pozitif çıkan 585 kişiden yalnızca 90'ı hasta: 90 / 585 ≈ %15</text>
    </svg>
  </DiagramFrame>
</template>
