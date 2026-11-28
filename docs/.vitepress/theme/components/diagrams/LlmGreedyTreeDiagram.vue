<template>
  <DiagramFrame caption="Açgözlü kod çözme ilk adımda en olası kelimeyi (güzel, 0.41) seçer ve geri dönmez. İki kelimelik devamların olasılığı ise iki adımın çarpımıdır. Bu örnekte ilk adımda daha az olası olan sıcak, ardından çok olası bir nokta geldiği için toplamda daha olası bir devam verir (0.20 ile 0.14). Her aday için yalnızca en olası ikinci kelime gösterilmiştir; sayılar örnek amaçlıdır.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="lmg3-title lmg3-desc">
      <title id="lmg3-title">Açgözlü yol ile toplamda en olası yolun farkı</title>
      <desc id="lmg3-desc">Solda Bugün hava çok bağlamı. Ondan üç dal çıkar: güzel 0.41, sıcak 0.25, soğuk 0.15. Her dalın ardından bir kelime gelir: güzel ardından ve 0.35, sıcak ardından nokta 0.80, soğuk ardından ve 0.40. Sağda çarpımlar yazar: 0.14, 0.20 ve 0.06. Açgözlü yol güzel ve, en olası yol sıcak nokta olarak renklendirilmiştir.</desc>
      <defs>
        <marker id="lmg3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmg3-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmg3-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="140" width="140" height="50" rx="6" />
      <text class="t-b" x="80" y="157">Bugün hava çok</text>
      <text class="t-xs t-muted" x="80" y="176">bağlam</text>
      <rect class="n-accent" x="210" y="40" width="120" height="50" rx="6" />
      <text class="t-b t-on-accent" x="270" y="57">güzel</text>
      <text class="t-xs t-on-accent" x="270" y="76">p = 0.41</text>
      <rect class="n-accent" x="390" y="40" width="110" height="50" rx="6" />
      <text class="t-b t-on-accent" x="445" y="57">ve</text>
      <text class="t-xs t-on-accent" x="445" y="76">p = 0.35</text>
      <text class="t-sm t-b t-accent t-start" x="530" y="65">0.41 × 0.35 = 0.14</text>
      <path class="l-accent" d="M150 165 L206 65" marker-end="url(#lmg3-ah-accent)" />
      <path class="l-accent" d="M330 65 H386" marker-end="url(#lmg3-ah-accent)" />
      <rect class="n-tip" x="210" y="140" width="120" height="50" rx="6" />
      <text class="t-b t-on-tip" x="270" y="157">sıcak</text>
      <text class="t-xs t-on-tip" x="270" y="176">p = 0.25</text>
      <rect class="n-tip" x="390" y="140" width="110" height="50" rx="6" />
      <text class="t-b t-on-tip" x="445" y="157">nokta</text>
      <text class="t-xs t-on-tip" x="445" y="176">p = 0.80</text>
      <text class="t-sm t-b t-tip t-start" x="530" y="165">0.25 × 0.80 = 0.20</text>
      <path class="l-tip" d="M150 165 L206 165" marker-end="url(#lmg3-ah-tip)" />
      <path class="l-tip" d="M330 165 H386" marker-end="url(#lmg3-ah-tip)" />
      <rect class="n" x="210" y="240" width="120" height="50" rx="6" />
      <text class="t-b" x="270" y="257">soğuk</text>
      <text class="t-xs t-muted" x="270" y="276">p = 0.15</text>
      <rect class="n" x="390" y="240" width="110" height="50" rx="6" />
      <text class="t-b" x="445" y="257">ve</text>
      <text class="t-xs t-muted" x="445" y="276">p = 0.40</text>
      <text class="t-sm t-muted t-start" x="530" y="265">0.15 × 0.40 = 0.06</text>
      <path class="l" d="M150 165 L206 265" marker-end="url(#lmg3-ah)" />
      <path class="l" d="M330 265 H386" marker-end="url(#lmg3-ah)" />
      <path class="l-accent" d="M40 316 H80" />
      <text class="t-xs t-start" x="90" y="316">açgözlü yol: her adımda en olasıyı seçer</text>
      <path class="l-tip" d="M390 316 H430" />
      <text class="t-xs t-start" x="440" y="316">iki adımda toplamı en olası yol</text>
    </svg>
  </DiagramFrame>
</template>
