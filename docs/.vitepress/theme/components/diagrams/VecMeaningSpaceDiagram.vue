<template>
  <DiagramFrame caption="Sayfadaki elle kurulmuş üç boyutlu vektörler. Eksenler hayvanlık, taşıtlık ve yenebilirliktir. Hayvanlar, taşıtlar ve yiyecekler üç ayrı bölgede toplanır. At hem hayvan hem binek olduğu için hayvanların biraz yukarısında, taşıtlara doğru durur. Kesikli çizgiler iki uzaklığı gösterir: kedi ile köpek 0,09, kedi ile araba 1,24. Gerçek modellerde eksenlerin adı yoktur ve boyut sayısı yüzlerle binler arasındadır.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="vca2-title vca2-desc">
      <title id="vca2-title">Üç boyutlu oyuncak gömme uzayı</title>
      <desc id="vca2-desc">Üç eksenli bir koordinat sistemi: sağa doğru hayvanlık, yukarı doğru taşıtlık, sol aşağı doğru yenebilirlik. Kedi ve köpek noktaları hayvanlık ekseninin ucuna yakın, birbirine çok yakın. At biraz daha yukarıda. Araba ve bisiklet taşıtlık ekseninin üstünde. Elma ve ekmek yenebilirlik ekseninin ucunda. Kedi ile köpek arasında 0,09, kedi ile araba arasında 1,24 yazan kesikli çizgiler var.</desc>
      <defs>
        <marker id="vca2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-axis" d="M300 210 H680" marker-end="url(#vca2-ah)" />
      <path class="l-axis" d="M300 210 V28" marker-end="url(#vca2-ah)" />
      <path class="l-axis" d="M300 210 L120 306" marker-end="url(#vca2-ah)" />
      <text class="t-sm t-b t-end" x="690" y="236">hayvanlık</text>
      <text class="t-sm t-b t-start" x="312" y="30">taşıtlık</text>
      <text class="t-sm t-b t-start" x="60" y="318">yenebilirlik</text>
      <text class="t-xs t-muted t-end" x="294" y="222">0</text>

      <path class="l l-thin l-dash" d="M598 202 L300 48" />
      <text class="t-xs t-warn" x="470" y="110">1,24</text>
      <path class="l l-thin l-dash" d="M598 202 L624 189" />
      <text class="t-xs t-tip" x="640" y="176">0,09</text>

      <circle class="dot-accent" cx="598" cy="202" r="6" />
      <text class="t-sm" x="592" y="226">kedi</text>
      <circle class="dot-accent" cx="624" cy="189" r="6" />
      <text class="t-sm t-start" x="636" y="196">köpek</text>
      <circle class="dot" cx="589" cy="112" r="6" />
      <text class="t-sm t-start" x="601" y="112">at</text>

      <circle class="dot" cx="300" cy="48" r="6" />
      <text class="t-sm t-end" x="288" y="48">araba</text>
      <circle class="dot" cx="300" cy="74" r="6" />
      <text class="t-sm t-end" x="288" y="76">bisiklet</text>

      <circle class="dot" cx="156" cy="295" r="6" />
      <text class="t-sm t-start" x="168" y="292">elma</text>
      <circle class="dot" cx="147" cy="287" r="6" />
      <text class="t-sm t-end" x="135" y="280">ekmek</text>

      <text class="t-xs t-muted t-start" x="430" y="290">hayvanlar sağda, taşıtlar yukarıda,</text>
      <text class="t-xs t-muted t-start" x="430" y="306">yiyecekler sol aşağıda toplanır</text>
    </svg>
  </DiagramFrame>
</template>
