<template>
  <DiagramFrame caption="Parti kararının karar ağacı. Kareler karar düğümü, daireler şans düğümüdür; düğümlerin içindeki sayılar geriye doğru çözmeyle bulunan değerlerdir. En iyi yol vurgulanmıştır: önce raporu almak (83), rapor yağmur derse salonu, güneş derse bahçeyi seçmek.">
    <svg viewBox="0 0 720 420" role="img" aria-labelledby="yzf5-title yzf5-desc">
      <title id="yzf5-title">Parti yeri için karar ağacı ve hava raporunun değeri</title>
      <desc id="yzf5-desc">Soldaki kök karar düğümünden üç dal çıkar: dışarıda, salonda ve önce raporu al. Dışarıda dalının şans düğümü 73 değerindedir; yağmurda 10, güneşte 100 fayda verir. Salonda dalı 67 değerindedir; yağmurda 60, güneşte 70. Rapor dalı 83 değerindedir: rapor yağmur derse karar düğümü salonu seçer ve 55 alır, güneş derse bahçeyi seçer ve 95 alır. Kökün değeri 83'tür.</desc>

      <path class="l" d="M60 210 H100" />
      <path class="l" d="M100 60 V320" />
      <path class="l" d="M100 60 H232" />
      <path class="l" d="M100 175 H232" />
      <path class="l" d="M100 320 H232" />
      <text class="t-xs t-start" x="110" y="52">dışarıda</text>
      <text class="t-xs t-start" x="110" y="167">salonda</text>
      <text class="t-xs t-accent t-start" x="110" y="312">raporu al (−5)</text>
      <path class="l-accent" d="M60 210 H100 V320 H232" />

      <path class="l" d="M268 60 H300 V30 H536" />
      <path class="l" d="M300 60 V90 H536" />
      <text class="t-xs t-muted" x="420" y="22">yağmur · 0,3</text>
      <text class="t-xs t-muted" x="420" y="82">güneş · 0,7</text>

      <path class="l" d="M268 175 H300 V150 H536" />
      <path class="l" d="M300 175 V200 H536" />
      <text class="t-xs t-muted" x="420" y="142">yağmur · 0,3</text>
      <text class="t-xs t-muted" x="420" y="192">güneş · 0,7</text>

      <path class="l" d="M268 320 H300 V280 H426" />
      <path class="l" d="M300 320 V370 H426" />
      <path class="l-accent" d="M268 320 H300 V280 H426" />
      <path class="l-accent" d="M300 320 V370 H426" />
      <text class="t-xs t-muted" x="363" y="272">yağmur · 0,3</text>
      <text class="t-xs t-muted" x="363" y="362">güneş · 0,7</text>

      <path class="l" d="M454 280 H490 V255 H536" />
      <path class="l" d="M490 280 V300 H536" />
      <path class="l" d="M454 370 H490 V345 H536" />
      <path class="l" d="M490 370 V390 H536" />
      <path class="l-accent" d="M454 280 H490 V255 H536" />
      <path class="l-accent" d="M454 370 H490 V345 H536" />

      <rect class="n-accent" x="20" y="190" width="40" height="40" rx="2" />
      <text class="t-xs t-b t-on-accent" x="40" y="210">83</text>

      <circle class="n" cx="250" cy="60" r="18" />
      <text class="t-xs t-b" x="250" y="60">73</text>
      <circle class="n" cx="250" cy="175" r="18" />
      <text class="t-xs t-b" x="250" y="175">67</text>
      <circle class="n-accent" cx="250" cy="320" r="18" />
      <text class="t-xs t-b t-on-accent" x="250" y="320">83</text>

      <rect class="n-accent" x="426" y="266" width="28" height="28" rx="2" />
      <text class="t-xs t-b t-on-accent" x="440" y="280">55</text>
      <rect class="n-accent" x="426" y="356" width="28" height="28" rx="2" />
      <text class="t-xs t-b t-on-accent" x="440" y="370">95</text>

      <rect class="n" x="540" y="15" width="160" height="30" rx="5" />
      <text class="t-sm" x="620" y="30">bahçede yağmur: 10</text>
      <rect class="n" x="540" y="75" width="160" height="30" rx="5" />
      <text class="t-sm" x="620" y="90">bahçede güneş: 100</text>
      <rect class="n" x="540" y="135" width="160" height="30" rx="5" />
      <text class="t-sm" x="620" y="150">salonda yağmur: 60</text>
      <rect class="n" x="540" y="185" width="160" height="30" rx="5" />
      <text class="t-sm" x="620" y="200">salonda güneş: 70</text>

      <rect class="n-tip" x="540" y="240" width="160" height="30" rx="5" />
      <text class="t-sm t-on-tip" x="620" y="255">salon: 60 − 5 = 55</text>
      <rect class="n" x="540" y="285" width="160" height="30" rx="5" />
      <text class="t-sm" x="620" y="300">bahçe: 10 − 5 = 5</text>
      <rect class="n-tip" x="540" y="330" width="160" height="30" rx="5" />
      <text class="t-sm t-on-tip" x="620" y="345">bahçe: 100 − 5 = 95</text>
      <rect class="n" x="540" y="375" width="160" height="30" rx="5" />
      <text class="t-sm" x="620" y="390">salon: 70 − 5 = 65</text>

      <rect class="n" x="20" y="388" width="14" height="14" rx="1" />
      <text class="t-xs t-muted t-start" x="40" y="395">karar düğümü</text>
      <circle class="n" cx="137" cy="395" r="7" />
      <text class="t-xs t-muted t-start" x="150" y="395">şans düğümü</text>
    </svg>
  </DiagramFrame>
</template>
