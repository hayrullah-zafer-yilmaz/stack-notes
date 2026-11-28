<template>
  <DiagramFrame caption="Skaler nicemleme bir cetvel gibi çalışır. -1 ile 1 arasındaki aralık 255 eşit adıma bölünür; her sayı en yakın çizgiye yuvarlanır ve yalnızca çizginin numarası (0–255) 1 baytta saklanır. 0,12 en yakın çizgi olan 143'e yuvarlanır ve geri çevrilince 0,1216 olur. Hata hiçbir zaman adımın yarısını geçmez.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcd10-title vcd10-desc">
      <title id="vcd10-title">Skaler nicemleme: bir sayıyı 256 seviyeden birine yuvarlamak</title>
      <desc id="vcd10-desc">Üstte -1'den 1'e uzanan bir sayı doğrusu; 0, 64, 128, 192 ve 255 numaralı kod çizgileri işaretli. 0,12 değerinin çevresi aşağıda büyütülmüş: 142, 143 ve 144 numaralı çizgiler ve aralarındaki adım yaklaşık 0,00784. 0,12, 143 numaralı çizgiye yuvarlanıyor. Altta üç kutu: float32 olarak 4 bayt, kod olarak 143 ve 1 bayt, geri çevrilmiş değer 0,1216 ve hata 0,0016.</desc>
      <defs>
        <marker id="vcd10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcd10-ahn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-axis" d="M60 60 H660" />
      <path class="l" d="M60 52 V68 M210.6 52 V68 M361.2 52 V68 M511.8 52 V68 M660 52 V68" />
      <text class="t-xs t-mono t-muted" x="60" y="38">kod 0</text>
      <text class="t-xs t-mono t-muted" x="210.6" y="38">64</text>
      <text class="t-xs t-mono t-muted" x="361.2" y="38">128</text>
      <text class="t-xs t-mono t-muted" x="511.8" y="38">192</text>
      <text class="t-xs t-mono t-muted" x="660" y="38">255</text>
      <text class="t-xs t-mono" x="60" y="84">−1</text>
      <text class="t-xs t-mono" x="361.2" y="84">≈ 0</text>
      <text class="t-xs t-mono" x="660" y="84">1</text>

      <rect class="n-accent" x="390" y="54" width="12" height="12" rx="2" />
      <path class="l l-thin l-dash" d="M390 66 L200 120" />
      <path class="l l-thin l-dash" d="M402 66 L520 120" />

      <rect class="n-plain" x="200" y="120" width="320" height="86" rx="6" />
      <path class="l" d="M210 165 H510" />
      <path class="l" d="M247.7 155 V175 M348 155 V175 M448.4 155 V175" />
      <text class="t-xs t-mono" x="247.7" y="190">142</text>
      <text class="t-xs t-mono t-b t-accent" x="348" y="190">143</text>
      <text class="t-xs t-mono" x="448.4" y="190">144</text>
      <path class="l l-thin" d="M348 140 H448.4" />
      <path class="l l-thin" d="M348 135 V145 M448.4 135 V145" />
      <text class="t-xs t-muted" x="398" y="131">adım ≈ 0,00784</text>
      <circle class="dot-accent" cx="328" cy="165" r="5" />
      <text class="t-xs t-b t-accent" x="300" y="140">0,12</text>
      <path class="l-accent" d="M333 168 Q340 178 345 170" marker-end="url(#vcd10-ah)" />

      <rect class="n" x="40" y="226" width="190" height="60" rx="8" />
      <text class="t-sm t-b" x="135" y="246">float32</text>
      <text class="t-xs t-mono" x="135" y="268">0,12 → 4 bayt</text>
      <path class="l" d="M230 256 H258" marker-end="url(#vcd10-ahn)" />
      <rect class="n-accent" x="264" y="226" width="190" height="60" rx="8" />
      <text class="t-sm t-b t-on-accent" x="359" y="246">kod</text>
      <text class="t-xs t-mono t-on-accent" x="359" y="268">143 → 1 bayt</text>
      <path class="l" d="M454 256 H482" marker-end="url(#vcd10-ahn)" />
      <rect class="n-tip" x="488" y="226" width="190" height="60" rx="8" />
      <text class="t-sm t-b t-on-tip" x="583" y="246">geri çevrilmiş</text>
      <text class="t-xs t-mono t-on-tip" x="583" y="268">0,1216 (hata 0,0016)</text>
    </svg>
  </DiagramFrame>
</template>
