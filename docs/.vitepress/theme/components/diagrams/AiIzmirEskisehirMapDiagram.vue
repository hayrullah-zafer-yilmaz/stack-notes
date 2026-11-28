<template>
  <DiagramFrame caption="Arama örneklerinde kullanılan küçük harita. Kutular şehirleri (düğüm), çizgiler aradaki yolları (kenar) gösterir. Çizgilerin üzerindeki sayılar yuvarlatılmış, yaklaşık yol uzunluklarıdır (km). Başlangıç İzmir, hedef Eskişehir.">
    <svg viewBox="0 0 720 390" role="img" aria-labelledby="yze1-title yze1-desc">
      <title id="yze1-title">İzmir'den Eskişehir'e örnek şehir haritası</title>
      <desc id="yze1-desc">Dokuz şehir ve on bir yol. İzmir, Manisa ve Balıkesir'e bağlıdır. Manisa Uşak'a, Balıkesir Bursa'ya, Bursa Eskişehir'e bağlıdır. Uşak; Denizli, Kütahya ve Afyon'a bağlıdır. Kütahya ile Afyon birbirine ve ikisi de Eskişehir'e bağlıdır. Denizli yalnızca Uşak'a bağlı bir çıkmazdır.</desc>

      <path class="l" d="M68 250 L230 250" />
      <path class="l" d="M68 250 L130 70" />
      <path class="l" d="M230 250 L390 250" />
      <path class="l" d="M130 70 L370 50" />
      <path class="l" d="M370 50 L630 90" />
      <path class="l" d="M390 250 L390 340" />
      <path class="l" d="M390 250 L520 160" />
      <path class="l" d="M390 250 L620 265" />
      <path class="l" d="M520 160 L620 265" />
      <path class="l" d="M520 160 L630 90" />
      <path class="l" d="M620 265 L630 90" />

      <rect class="n-plain" x="133" y="241" width="32" height="18" rx="9" />
      <text class="t-xs" x="149" y="250">40</text>
      <rect class="n-plain" x="83" y="151" width="32" height="18" rx="9" />
      <text class="t-xs" x="99" y="160">175</text>
      <rect class="n-plain" x="294" y="241" width="32" height="18" rx="9" />
      <text class="t-xs" x="310" y="250">190</text>
      <rect class="n-plain" x="234" y="51" width="32" height="18" rx="9" />
      <text class="t-xs" x="250" y="60">150</text>
      <rect class="n-plain" x="484" y="61" width="32" height="18" rx="9" />
      <text class="t-xs" x="500" y="70">150</text>
      <rect class="n-plain" x="374" y="286" width="32" height="18" rx="9" />
      <text class="t-xs" x="390" y="295">165</text>
      <rect class="n-plain" x="439" y="196" width="32" height="18" rx="9" />
      <text class="t-xs" x="455" y="205">140</text>
      <rect class="n-plain" x="489" y="249" width="32" height="18" rx="9" />
      <text class="t-xs" x="505" y="258">115</text>
      <rect class="n-plain" x="554" y="204" width="32" height="18" rx="9" />
      <text class="t-xs" x="570" y="213">100</text>
      <rect class="n-plain" x="559" y="116" width="32" height="18" rx="9" />
      <text class="t-xs" x="575" y="125">80</text>
      <rect class="n-plain" x="609" y="166" width="32" height="18" rx="9" />
      <text class="t-xs" x="625" y="175">150</text>

      <rect class="n-accent" x="18" y="232" width="100" height="36" rx="6" />
      <text class="t-b t-on-accent" x="68" y="250">İzmir</text>
      <rect class="n" x="180" y="232" width="100" height="36" rx="6" />
      <text class="t-b" x="230" y="250">Manisa</text>
      <rect class="n" x="80" y="52" width="100" height="36" rx="6" />
      <text class="t-b" x="130" y="70">Balıkesir</text>
      <rect class="n" x="320" y="32" width="100" height="36" rx="6" />
      <text class="t-b" x="370" y="50">Bursa</text>
      <rect class="n-tip" x="580" y="72" width="100" height="36" rx="6" />
      <text class="t-b t-on-tip" x="630" y="90">Eskişehir</text>
      <rect class="n" x="340" y="232" width="100" height="36" rx="6" />
      <text class="t-b" x="390" y="250">Uşak</text>
      <rect class="n" x="470" y="142" width="100" height="36" rx="6" />
      <text class="t-b" x="520" y="160">Kütahya</text>
      <rect class="n" x="570" y="247" width="100" height="36" rx="6" />
      <text class="t-b" x="620" y="265">Afyon</text>
      <rect class="n" x="340" y="322" width="100" height="36" rx="6" />
      <text class="t-b" x="390" y="340">Denizli</text>

      <rect class="n-accent" x="20" y="320" width="16" height="16" rx="3" />
      <text class="t-xs t-start" x="44" y="328">başlangıç</text>
      <rect class="n-tip" x="20" y="346" width="16" height="16" rx="3" />
      <text class="t-xs t-start" x="44" y="354">hedef</text>
      <text class="t-xs t-muted t-start" x="120" y="328">sayılar: yaklaşık</text>
      <text class="t-xs t-muted t-start" x="120" y="346">yol uzunluğu (km)</text>
    </svg>
  </DiagramFrame>
</template>
