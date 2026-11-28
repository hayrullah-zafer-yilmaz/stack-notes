<template>
  <DiagramFrame caption="Aynı beş aday ve aynı sorgu. Solda yalnızca sorguya benzerliğe göre seçim: sorguya en yakın üç parça birbirinin neredeyse kopyası. Sağda MMR: ilk seçimden sonra her yeni aday, zaten seçilmiş olanlara benzediği ölçüde puan kaybeder; bu yüzden ikinci ve üçüncü sırada başka konulardan parçalar gelir. Numaralar seçim sırasıdır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vce9-title vce9-desc">
      <title id="vce9-title">Benzerliğe göre seçim ile MMR seçimi</title>
      <desc id="vce9-desc">İki panelde aynı noktalar var: bir sorgu noktası, ona çok yakın üç pil parçası, uzakta bir şarj ve bir garanti parçası. Solda seçilen üç nokta üç pil parçası. Sağda seçilenler bir pil parçası, garanti ve şarj.</desc>

      <rect class="n" x="20" y="20" width="320" height="260" rx="8" />
      <text class="t-sm t-b" x="180" y="42">Yalnız benzerlik (λ = 1)</text>
      <text class="t-xs t-muted" x="180" y="60">seçilen üç parça aynı şeyi söylüyor</text>
      <circle class="dot" cx="150" cy="140" r="5" />
      <circle class="dot" cx="172" cy="158" r="5" />
      <circle class="dot" cx="146" cy="176" r="5" />
      <circle class="dot" cx="250" cy="110" r="5" />
      <circle class="dot" cx="238" cy="250" r="5" />
      <circle class="dot-accent" cx="80" cy="165" r="6" />
      <text class="t-xs t-accent" x="80" y="185">sorgu</text>
      <text class="t-xs t-muted t-start" x="190" y="162">pil-a, pil-b, pil-c</text>
      <text class="t-xs t-muted t-start" x="268" y="114">sarj</text>
      <text class="t-xs t-muted t-start" x="250" y="254">garanti</text>
      <circle class="l-accent" cx="146" cy="176" r="10" />
      <text class="t-xs t-b t-accent" x="130" y="188">1</text>
      <circle class="l-accent" cx="172" cy="158" r="10" />
      <text class="t-xs t-b t-accent" x="188" y="146">2</text>
      <circle class="l-accent" cx="150" cy="140" r="10" />
      <text class="t-xs t-b t-accent" x="150" y="122">3</text>

      <rect class="n" x="380" y="20" width="320" height="260" rx="8" />
      <text class="t-sm t-b" x="540" y="42">MMR (λ = 0,5)</text>
      <text class="t-xs t-muted" x="540" y="60">ikinci ve üçüncü seçim farklı konulardan</text>
      <circle class="dot" cx="510" cy="140" r="5" />
      <circle class="dot" cx="532" cy="158" r="5" />
      <circle class="dot" cx="506" cy="176" r="5" />
      <circle class="dot" cx="610" cy="110" r="5" />
      <circle class="dot" cx="598" cy="250" r="5" />
      <circle class="dot-accent" cx="440" cy="165" r="6" />
      <text class="t-xs t-accent" x="440" y="185">sorgu</text>
      <text class="t-xs t-muted t-start" x="550" y="162">pil-a, pil-b, pil-c</text>
      <text class="t-xs t-muted t-start" x="628" y="114">sarj</text>
      <text class="t-xs t-muted t-start" x="610" y="254">garanti</text>
      <circle class="l-accent" cx="506" cy="176" r="10" />
      <text class="t-xs t-b t-accent" x="490" y="188">1</text>
      <circle class="l-accent" cx="598" cy="250" r="10" />
      <text class="t-xs t-b t-accent" x="598" y="232">2</text>
      <circle class="l-accent" cx="610" cy="110" r="10" />
      <text class="t-xs t-b t-accent" x="610" y="92">3</text>
    </svg>
  </DiagramFrame>
</template>
