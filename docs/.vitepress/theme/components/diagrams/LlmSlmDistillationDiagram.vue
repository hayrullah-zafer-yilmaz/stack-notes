<template>
  <DiagramFrame caption="Bilgi damıtma: aynı girdi hem büyük öğretmen modele hem küçük öğrenci modele verilir. Öğrenci yalnızca doğru cevabı değil, öğretmenin olasılık dağılımını da taklit etmeyi öğrenir. Bu yumuşak hedefler, örneğin köpeğin arabadan çok daha olası bir yanlış olduğunu da taşır. Olasılıklar sayfadaki örnek koddan alınmıştır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="lmb15-title lmb15-desc">
      <title id="lmb15-title">Büyük bir öğretmen modelden küçük bir öğrenci modele bilgi damıtma</title>
      <desc id="lmb15-desc">Solda girdi metni, üstünde öğretmen model. Öğretmenin çıktısı olan yumuşak hedefler ortada küçük bir çubuk grafikle gösterilir: kedi 0,727, köpek 0,268, araba 0,005. Bu hedefler sağdaki öğrenci modele gider. Girdi metni de doğrudan öğrenciye verilir.</desc>
      <defs>
        <marker id="lmb15-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="40" width="170" height="70" rx="6" />
      <text class="t-b t-on-info" x="105" y="64">Öğretmen model</text>
      <text class="t-xs t-on-info" x="105" y="86">büyük, ör. 70B</text>

      <rect class="n" x="20" y="150" width="170" height="50" rx="6" />
      <text class="t-b" x="105" y="168">Girdi</text>
      <text class="t-xs t-muted" x="105" y="186">Bahçede miyavlayan …</text>

      <text class="t-sm t-b" x="370" y="30">yumuşak hedefler</text>
      <text class="t-xs t-end" x="320" y="58">kedi</text>
      <rect class="n-info" x="330" y="50" width="109" height="16" rx="3" />
      <text class="t-xs t-start" x="445" y="58">0,727</text>
      <text class="t-xs t-end" x="320" y="82">köpek</text>
      <rect class="n-info" x="330" y="74" width="40.2" height="16" rx="3" />
      <text class="t-xs t-start" x="376" y="82">0,268</text>
      <text class="t-xs t-end" x="320" y="106">araba</text>
      <rect class="n-info" x="330" y="98" width="1" height="16" />
      <text class="t-xs t-start" x="338" y="106">0,005</text>

      <rect class="n-accent" x="530" y="150" width="170" height="70" rx="6" />
      <text class="t-b t-on-accent" x="615" y="174">Öğrenci model</text>
      <text class="t-xs t-on-accent" x="615" y="196">küçük, ör. 1B</text>

      <path class="l" d="M105 150 V114" marker-end="url(#lmb15-ah)" />
      <path class="l" d="M190 75 H262" marker-end="url(#lmb15-ah)" />
      <path class="l" d="M495 75 H615 V146" marker-end="url(#lmb15-ah)" />
      <path class="l" d="M190 175 H526" marker-end="url(#lmb15-ah)" />
      <text class="t-xs t-muted" x="358" y="163">aynı girdi öğrenciye de verilir</text>

      <text class="t-xs t-muted" x="360" y="240">Öğrenci, öğretmenin dağılımına yaklaştıkça büyük modelin bilgisinin bir kısmını çok daha az parametreyle taşır.</text>
    </svg>
  </DiagramFrame>
</template>
