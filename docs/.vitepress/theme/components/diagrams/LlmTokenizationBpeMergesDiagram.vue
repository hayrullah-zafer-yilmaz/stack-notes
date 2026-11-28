<template>
  <DiagramFrame caption="Bu sayfadaki küçük BPE eğitiminde öğrenilen birleştirmeler sırayla uygulandıkça &quot;evlerimizden&quot; kelimesi 12 harften 2 token'a iner. Vurgulu kutular birleştirmeyle oluşmuş, birden fazla harfli token'lardır. Kelime eğitim derleminde hiç geçmediği halde, derlemdeki benzer kelimelerden öğrenilen parçalarla bölünür.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="lmn12-title lmn12-desc">
      <title id="lmn12-title">BPE birleştirmeleriyle evlerimizden kelimesinin bölünmesi</title>
      <desc id="lmn12-desc">Beş satır: 0 birleşmede 12 tek harf; 4 birleşmede ev, ler, i, m, i, z, de, n olmak üzere 8 token; 13 birleşmede ev, ler, imiz, den olmak üzere 4 token; 14 birleşmede evler, imiz, den olmak üzere 3 token; 19 birleşmede evlerimiz ve den olmak üzere 2 token.</desc>

      <text class="t-sm t-b t-start" x="20" y="44">0 birleşme</text>
      <rect class="n" x="140" y="30" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="150.7" y="44">e</text>
      <rect class="n" x="166.4" y="30" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="177.1" y="44">v</text>
      <rect class="n" x="192.8" y="30" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="203.5" y="44">l</text>
      <rect class="n" x="219.2" y="30" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="229.9" y="44">e</text>
      <rect class="n" x="245.6" y="30" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="256.3" y="44">r</text>
      <rect class="n" x="272" y="30" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="282.7" y="44">i</text>
      <rect class="n" x="298.4" y="30" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="309.1" y="44">m</text>
      <rect class="n" x="324.8" y="30" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="335.5" y="44">i</text>
      <rect class="n" x="351.2" y="30" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="361.9" y="44">z</text>
      <rect class="n" x="377.6" y="30" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="388.3" y="44">d</text>
      <rect class="n" x="404" y="30" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="414.7" y="44">e</text>
      <rect class="n" x="430.4" y="30" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="441.1" y="44">n</text>
      <text class="t-sm t-muted t-end" x="700" y="44">12 token</text>

      <text class="t-sm t-b t-start" x="20" y="92">4 birleşme</text>
      <rect class="n-accent" x="140" y="78" width="28.8" height="28" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="154.4" y="92">ev</text>
      <rect class="n-accent" x="173.8" y="78" width="36.2" height="28" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="191.9" y="92">ler</text>
      <rect class="n" x="215" y="78" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="225.7" y="92">i</text>
      <rect class="n" x="241.4" y="78" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="252.1" y="92">m</text>
      <rect class="n" x="267.8" y="78" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="278.5" y="92">i</text>
      <rect class="n" x="294.2" y="78" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="304.9" y="92">z</text>
      <rect class="n-accent" x="320.6" y="78" width="28.8" height="28" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="335" y="92">de</text>
      <rect class="n" x="354.4" y="78" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="365.1" y="92">n</text>
      <text class="t-sm t-muted t-end" x="700" y="92">8 token</text>

      <text class="t-sm t-b t-start" x="20" y="140">13 birleşme</text>
      <rect class="n-accent" x="140" y="126" width="28.8" height="28" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="154.4" y="140">ev</text>
      <rect class="n-accent" x="173.8" y="126" width="36.2" height="28" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="191.9" y="140">ler</text>
      <rect class="n-accent" x="215" y="126" width="43.6" height="28" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="236.8" y="140">imiz</text>
      <rect class="n-accent" x="263.6" y="126" width="36.2" height="28" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="281.7" y="140">den</text>
      <text class="t-sm t-muted t-end" x="700" y="140">4 token</text>

      <text class="t-sm t-b t-start" x="20" y="188">14 birleşme</text>
      <rect class="n-accent" x="140" y="174" width="51" height="28" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="165.5" y="188">evler</text>
      <rect class="n-accent" x="196" y="174" width="43.6" height="28" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="217.8" y="188">imiz</text>
      <rect class="n-accent" x="244.6" y="174" width="36.2" height="28" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="262.7" y="188">den</text>
      <text class="t-sm t-muted t-end" x="700" y="188">3 token</text>

      <text class="t-sm t-b t-start" x="20" y="236">19 birleşme</text>
      <rect class="n-accent" x="140" y="222" width="80.6" height="28" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="180.3" y="236">evlerimiz</text>
      <rect class="n-accent" x="225.6" y="222" width="36.2" height="28" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="243.7" y="236">den</text>
      <text class="t-sm t-muted t-end" x="700" y="236">2 token</text>

    </svg>
  </DiagramFrame>
</template>
