<template>
  <DiagramFrame caption="'kedi' isteminin 'süt içti .' ile devam etme olasılığı, her adımdaki koşullu olasılıkların çarpımıdır. Aynı bilgi log olasılıkların toplamıyla da tutulabilir. Toplamın e üzerisi alınınca çarpım geri gelir. Uzun metinlerde çarpım hızla sıfıra yaklaştığı için modeller ve API'ler toplamı kullanır.">
    <svg viewBox="0 0 720 292" role="img" aria-labelledby="lmf6-title lmf6-desc">
      <title id="lmf6-title">Bir devamın olasılığı: çarpım ve log toplamı</title>
      <desc id="lmf6-desc">Üstte dört token: kedi (istem), süt, içti, nokta. Her üretilen token'ın altında olasılığı ve log olasılığı var: süt 0,5 ve −0,693; içti 0,667 ve −0,405; nokta 1 ve 0. Altta iki kutu: olasılıkların çarpımı 0,333; log olasılıkların toplamı −1,099. İkisi ln ve e üzeri ile birbirine çevrilir.</desc>
      <defs>
        <marker id="lmf6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-muted t-end" x="116" y="44">token</text>
      <text class="t-sm t-muted t-end" x="116" y="104">olasılık p</text>
      <text class="t-sm t-muted t-end" x="116" y="150">log olasılık</text>
      <rect class="n-info" x="130" y="24" width="110" height="40" rx="6" />
      <text class="t-mono t-b t-on-info" x="185" y="44">kedi</text>
      <text class="t-xs t-muted" x="185" y="104">istem</text>
      <rect class="n-tip" x="280" y="24" width="110" height="40" rx="6" />
      <text class="t-mono t-b t-on-tip" x="335" y="44">süt</text>
      <path class="l" d="M240 44 H276" marker-end="url(#lmf6-ah)" />
      <text class="t-xs t-mono t-muted" x="335" y="76">P(süt | kedi)</text>
      <rect class="n" x="290" y="88" width="90" height="32" rx="6" />
      <text class="t-sm" x="335" y="104">0,5</text>
      <rect class="n" x="290" y="134" width="90" height="32" rx="6" />
      <text class="t-sm" x="335" y="150">−0,693</text>
      <rect class="n-tip" x="430" y="24" width="110" height="40" rx="6" />
      <text class="t-mono t-b t-on-tip" x="485" y="44">içti</text>
      <path class="l" d="M390 44 H426" marker-end="url(#lmf6-ah)" />
      <text class="t-xs t-mono t-muted" x="485" y="76">P(içti | süt)</text>
      <rect class="n" x="440" y="88" width="90" height="32" rx="6" />
      <text class="t-sm" x="485" y="104">0,667</text>
      <rect class="n" x="440" y="134" width="90" height="32" rx="6" />
      <text class="t-sm" x="485" y="150">−0,405</text>
      <rect class="n-tip" x="580" y="24" width="110" height="40" rx="6" />
      <text class="t-mono t-b t-on-tip" x="635" y="44">.</text>
      <path class="l" d="M540 44 H576" marker-end="url(#lmf6-ah)" />
      <text class="t-xs t-mono t-muted" x="635" y="76">P(. | içti)</text>
      <rect class="n" x="590" y="88" width="90" height="32" rx="6" />
      <text class="t-sm" x="635" y="104">1</text>
      <rect class="n" x="590" y="134" width="90" height="32" rx="6" />
      <text class="t-sm" x="635" y="150">0</text>

      <rect class="n-accent" x="20" y="196" width="320" height="58" rx="6" />
      <text class="t-sm t-b t-on-accent" x="180" y="214">Olasılıkları çarp</text>
      <text class="t-sm t-on-accent" x="180" y="236">0,5 × 0,667 × 1 = 0,333</text>
      <rect class="n-info" x="380" y="196" width="320" height="58" rx="6" />
      <text class="t-sm t-b t-on-info" x="540" y="214">Log olasılıkları topla</text>
      <text class="t-sm t-on-info" x="540" y="236">−0,693 + (−0,405) + 0 = −1,099</text>
      <path class="l" d="M340 216 H376" marker-end="url(#lmf6-ah)" />
      <path class="l" d="M380 236 H344" marker-end="url(#lmf6-ah)" />
      <text class="t-xs t-muted" x="360" y="276">ln ile bir yöne, e üzeri ile geri: ln 0,333 = −1,099</text>
    </svg>
  </DiagramFrame>
</template>
