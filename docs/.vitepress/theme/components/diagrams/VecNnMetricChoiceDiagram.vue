<template>
  <DiagramFrame caption="Aynı üç nokta, iki ölçü, iki farklı en yakın komşu. Öklid uzaklığı noktalar arasındaki düz çizginin boyuna bakar: sorguya en yakın nokta A'dır. Kosinüs benzerliği yalnızca yöne bakar: B, sorguyla tam aynı doğrultuda olduğu için en benzer noktadır, uzunluğu işe karışmaz.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="vcd2-title vcd2-desc">
      <title id="vcd2-title">Öklid uzaklığı ile kosinüs benzerliğinin farklı komşular seçmesi</title>
      <desc id="vcd2-desc">Solda bir koordinat düzlemi. Başlangıç noktasından dört ok çıkıyor: kısa bir sorgu oku, ona yakın ama farklı yönde A, yukarıda C ve sorguyla aynı yönde ama çok uzun B. Sorgu ile A arasında kısa kesikli bir çizgi Öklid uzaklığını gösteriyor. Sağda iki kutu: Öklid'e göre sıra A, C, B; kosinüse göre sıra B, A, C.</desc>
      <defs>
        <marker id="vcd2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcd2-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcd2-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-axis" d="M60 300 H340" />
      <path class="l-axis" d="M60 300 V30" />
      <text class="t-xs t-muted" x="52" y="312">0</text>

      <path class="l-info" d="M60 300 L290 70" marker-end="url(#vcd2-ahi)" />
      <path class="l l-thin" d="M60 300 L134 275" marker-end="url(#vcd2-ah)" />
      <path class="l l-thin" d="M60 300 L85 174" marker-end="url(#vcd2-ah)" />
      <path class="l-warn" d="M60 300 L109 251" marker-end="url(#vcd2-ahw)" />
      <path class="l-accent l-dash" d="M112 248 L138 274" />

      <circle class="dot-accent" cx="138" cy="274" r="5" />
      <text class="t-sm t-b t-start" x="148" y="278">A (0,3; 0,1)</text>
      <circle class="dot" cx="294" cy="66" r="5" />
      <text class="t-sm t-b t-start" x="250" y="50">B (0,9; 0,9)</text>
      <circle class="dot" cx="86" cy="170" r="5" />
      <text class="t-sm t-b t-start" x="96" y="166">C (0,1; 0,5)</text>
      <rect class="n-warn" x="106" y="242" width="12" height="12" rx="2" />
      <text class="t-sm t-b t-warn t-start" x="124" y="236">sorgu (0,2; 0,2)</text>
      <text class="t-xs t-accent t-start" x="132" y="256">0,141</text>
      <text class="t-xs t-info t-start" x="214" y="166">aynı yön</text>

      <rect class="n-accent" x="400" y="40" width="300" height="110" rx="8" />
      <text class="t-b t-on-accent" x="550" y="64">Öklid uzaklığına göre</text>
      <text class="t-sm t-on-accent" x="550" y="92">en yakın: A (uzaklık 0,141)</text>
      <text class="t-sm t-mono t-on-accent" x="550" y="120">sıra: A, C, B</text>

      <rect class="n-info" x="400" y="170" width="300" height="110" rx="8" />
      <text class="t-b t-on-info" x="550" y="194">Kosinüs benzerliğine göre</text>
      <text class="t-sm t-on-info" x="550" y="222">en benzer: B (benzerlik 1,000)</text>
      <text class="t-sm t-mono t-on-info" x="550" y="250">sıra: B, A, C</text>
    </svg>
  </DiagramFrame>
</template>
