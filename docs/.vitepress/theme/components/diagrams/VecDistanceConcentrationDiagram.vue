<template>
  <DiagramFrame caption="Rastgele 500 noktada, bir sorguya en yakın noktanın uzaklığı, en uzak noktanın uzaklığına bölündü. 2 boyutta en yakın nokta, en uzaktakinin yalnızca %3'ü kadar uzakta. 1.000 boyutta bu oran 0,89'a çıkıyor: bütün noktalar sorgudan kabaca aynı uzaklıkta. Değerler bu sayfadaki Python deneyinden.">
    <svg viewBox="0 0 720 306" role="img" aria-labelledby="vcb12-title vcb12-desc">
      <title id="vcb12-title">Boyut arttıkça en yakın ve en uzak uzaklıkların birbirine yaklaşması</title>
      <desc id="vcb12-desc">Dört satır: 2, 10, 100 ve 1.000 boyut. Her satırda en yakın uzaklık dolu bir noktayla, en uzak uzaklık sağ uçta boş bir noktayla gösterilir; eksen en uzak uzaklığa göre 0 ile 1 arasıdır. Dolu noktalar sırasıyla 0,03, 0,29, 0,72 ve 0,89 konumundadır; aralık boyut arttıkça daralır.</desc>

      <circle class="dot-accent" cx="150" cy="22" r="5" />
      <text class="t-xs t-start" x="162" y="22">en yakın nokta</text>
      <circle class="dot" cx="290" cy="22" r="5" />
      <text class="t-xs t-start" x="302" y="22">en uzak nokta (1 kabul edildi)</text>
      <text class="t-sm t-end" x="134" y="70">2 boyut</text>
      <path class="l-accent" d="M164 70 H650" />
      <circle class="dot-accent" cx="164" cy="70" r="6" />
      <circle class="dot" cx="650" cy="70" r="6" />
      <text class="t-xs t-mono" x="164" y="54">0,03</text>
      <text class="t-sm t-end" x="134" y="120">10 boyut</text>
      <path class="l-accent" d="M295 120 H650" />
      <circle class="dot-accent" cx="295" cy="120" r="6" />
      <circle class="dot" cx="650" cy="120" r="6" />
      <text class="t-xs t-mono" x="295" y="104">0,29</text>
      <text class="t-sm t-end" x="134" y="170">100 boyut</text>
      <path class="l-accent" d="M511 170 H650" />
      <circle class="dot-accent" cx="511" cy="170" r="6" />
      <circle class="dot" cx="650" cy="170" r="6" />
      <text class="t-xs t-mono" x="511" y="154">0,72</text>
      <text class="t-sm t-end" x="134" y="220">1.000 boyut</text>
      <path class="l-accent" d="M594 220 H650" />
      <circle class="dot-accent" cx="594" cy="220" r="6" />
      <circle class="dot" cx="650" cy="220" r="6" />
      <text class="t-xs t-mono" x="594" y="204">0,89</text>
      <path class="l-axis" d="M150 260 H650" />
      <path class="l l-thin" d="M150 260 V266" />
      <text class="t-xs t-muted" x="150" y="280">0</text>
      <path class="l l-thin" d="M275 260 V266" />
      <text class="t-xs t-muted" x="275" y="280">0,25</text>
      <path class="l l-thin" d="M400 260 V266" />
      <text class="t-xs t-muted" x="400" y="280">0,5</text>
      <path class="l l-thin" d="M525 260 V266" />
      <text class="t-xs t-muted" x="525" y="280">0,75</text>
      <path class="l l-thin" d="M650 260 V266" />
      <text class="t-xs t-muted" x="650" y="280">1</text>
      <text class="t-xs t-muted" x="400" y="296">en yakın uzaklık / en uzak uzaklık</text>
    </svg>
  </DiagramFrame>
</template>
