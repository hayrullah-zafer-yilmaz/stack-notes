<template>
  <DiagramFrame caption="Naive Bayes sınıflandırıcısı yeni bir e-postayı her sınıf için ayrı ayrı puanlar. Puan, sınıfın genel oranı ile her kelimenin o sınıfta görülme olasılığının çarpımıdır. Hangi sınıfın puanı büyükse karar odur. Sayılar sayfadaki altı e-postalık eğitim verisinden gelir.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="yzb5-title yzb5-desc">
      <title id="yzb5-title">Naive Bayes ile spam kararı</title>
      <desc id="yzb5-desc">Solda yeni e-posta kutusu: bedava indirim. İki ok iki puan kutusuna gider. Spam puanı: altıda üç çarpı yirmi sekizde dört çarpı yirmi sekizde iki, yaklaşık 0,0051. Normal puanı: altıda üç çarpı yirmi yedide bir çarpı yirmi yedide bir, yaklaşık 0,0007. İki kutudan sağdaki karar kutusuna ok gider; karar spam. Altta, her sayıma 1 eklendiği notu vardır.</desc>
      <defs>
        <marker id="yzb5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzb5-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="95" width="150" height="70" rx="6" />
      <text class="t-b" x="95" y="117">Yeni e-posta</text>
      <text class="t-sm t-mono" x="95" y="142">bedava indirim</text>

      <path class="l" d="M170 120 H185 V65 H196" marker-end="url(#yzb5-ah)" />
      <path class="l" d="M170 140 H185 V195 H196" marker-end="url(#yzb5-ah)" />

      <rect class="n-warn" x="200" y="20" width="360" height="90" rx="6" />
      <text class="t-b t-on-warn" x="380" y="40">Spam puanı</text>
      <text class="t-xs t-mono t-on-warn" x="380" y="64">P(spam) × P(bedava|spam) × P(indirim|spam)</text>
      <text class="t-sm t-on-warn" x="380" y="88">= 3/6 × 4/28 × 2/28 ≈ 0,0051</text>

      <rect class="n-info" x="200" y="150" width="360" height="90" rx="6" />
      <text class="t-b t-on-info" x="380" y="170">Normal puanı</text>
      <text class="t-xs t-mono t-on-info" x="380" y="194">P(normal) × P(bedava|normal) × P(indirim|normal)</text>
      <text class="t-sm t-on-info" x="380" y="218">= 3/6 × 1/27 × 1/27 ≈ 0,0007</text>

      <path class="l-accent" d="M560 65 H573 V120 H586" marker-end="url(#yzb5-ah-accent)" />
      <path class="l" d="M560 195 H573 V140 H586" marker-end="url(#yzb5-ah)" />

      <rect class="n-accent" x="590" y="95" width="110" height="70" rx="6" />
      <text class="t-b t-on-accent" x="645" y="117">Karar</text>
      <text class="t-sm t-on-accent" x="645" y="142">spam</text>

      <text class="t-xs t-muted" x="360" y="262">Her sayıma 1 eklenir (Laplace düzeltmesi). Payda: sınıftaki kelime sayısı + sözlükteki 16 kelime.</text>
    </svg>
  </DiagramFrame>
</template>
