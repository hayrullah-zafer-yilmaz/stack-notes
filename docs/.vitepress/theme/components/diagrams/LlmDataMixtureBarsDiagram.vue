<template>
  <DiagramFrame caption="GPT-3'ün eğitim karışımı (Brown ve diğerleri, 2020). Her kaynağın üstteki çubuğu, o kaynağın elde bulunan toplam 499 milyar token içindeki payıdır. Alttaki çubuk, eğitim sırasında örneklerin yüzde kaçının o kaynaktan çekildiğidir. Küçük ama kaliteli kaynaklar paylarından çok daha sık örneklenmiş, filtrelenmiş Common Crawl ise payının altında kullanılmıştır.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="lmn2-title lmn2-desc">
      <title id="lmn2-title">GPT-3 eğitim verisinde kaynak payları ve eğitim ağırlıkları</title>
      <desc id="lmn2-desc">Beş kaynak için iki yatay çubuk: derlemdeki pay ve eğitimdeki ağırlık. Common Crawl yüzde 82,2 pay, yüzde 60 ağırlık. WebText2 yüzde 3,8 pay, yüzde 22 ağırlık. Books1 yüzde 2,4 pay, yüzde 8 ağırlık. Books2 yüzde 11,0 pay, yüzde 8 ağırlık. Wikipedia yüzde 0,6 pay, yüzde 3 ağırlık.</desc>

      <rect class="n-info" x="200" y="24" width="14" height="14" rx="2" />
      <text class="t-sm t-start" x="222" y="31">Derlemdeki payı (token)</text>
      <rect class="n-accent" x="430" y="24" width="14" height="14" rx="2" />
      <text class="t-sm t-start" x="452" y="31">Eğitimdeki ağırlığı</text>

      <text class="t-sm t-end" x="185" y="88">Common Crawl (filtreli)</text>
      <rect class="n-info" x="200" y="70" width="361.5" height="16" rx="2" />
      <text class="t-xs t-info t-start" x="567.5" y="78">%82,2</text>
      <rect class="n-accent" x="200" y="89" width="264" height="16" rx="2" />
      <text class="t-xs t-accent t-start" x="470" y="97">%60</text>

      <text class="t-sm t-end" x="185" y="140">WebText2</text>
      <rect class="n-info" x="200" y="122" width="16.8" height="16" rx="2" />
      <text class="t-xs t-info t-start" x="222.8" y="130">%3,8</text>
      <rect class="n-accent" x="200" y="141" width="96.8" height="16" rx="2" />
      <text class="t-xs t-accent t-start" x="302.8" y="149">%22</text>

      <text class="t-sm t-end" x="185" y="192">Books1</text>
      <rect class="n-info" x="200" y="174" width="10.6" height="16" rx="2" />
      <text class="t-xs t-info t-start" x="216.6" y="182">%2,4</text>
      <rect class="n-accent" x="200" y="193" width="35.2" height="16" rx="2" />
      <text class="t-xs t-accent t-start" x="241.2" y="201">%8</text>

      <text class="t-sm t-end" x="185" y="244">Books2</text>
      <rect class="n-info" x="200" y="226" width="48.5" height="16" rx="2" />
      <text class="t-xs t-info t-start" x="254.5" y="234">%11,0</text>
      <rect class="n-accent" x="200" y="245" width="35.2" height="16" rx="2" />
      <text class="t-xs t-accent t-start" x="241.2" y="253">%8</text>

      <text class="t-sm t-end" x="185" y="296">Wikipedia</text>
      <rect class="n-info" x="200" y="278" width="2.6" height="16" rx="2" />
      <text class="t-xs t-info t-start" x="208.6" y="286">%0,6</text>
      <rect class="n-accent" x="200" y="297" width="13.2" height="16" rx="2" />
      <text class="t-xs t-accent t-start" x="219.2" y="305">%3</text>

      <path class="l-axis" d="M200 60 V322" />
    </svg>
  </DiagramFrame>
</template>
