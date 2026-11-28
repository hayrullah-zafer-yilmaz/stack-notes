<template>
  <DiagramFrame caption="Değerlendirme yöntemlerinin yelpazesi. Soldaki yöntemler kodla çalışır: ucuzdur, hızlıdır ve her seferinde aynı sonucu verir, ama yalnızca tek doğru cevabı olan görevlere uyar. Sağa gittikçe yöntemler açık uçlu cevapları da ölçebilir, ama pahalılaşır, yavaşlar ve kendi hataları olur. İyi bir değerlendirme planı birkaçını birlikte kullanır.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="peg13-title peg13-desc">
      <title id="peg13-title">Kesin eşleşmeden insan incelemesine değerlendirme yöntemleri</title>
      <desc id="peg13-desc">Beş kutu soldan sağa: kesin eşleşme, normalleştirilmiş eşleşme, benzerlik ve içerir denetimi, rubrikle LLM hakem, insan incelemesi. Altta iki yönlü bir ok: sol uç ucuz, hızlı ve tekrarlanabilir; sağ uç pahalı, yavaş ve açık uçlu görevlere uygun.</desc>
      <defs>
        <marker id="peg13-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-tip" x="20" y="30" width="124" height="96" rx="6" />
      <text class="t-sm t-b t-on-tip" x="82" y="52">Kesin</text>
      <text class="t-sm t-b t-on-tip" x="82" y="70">eşleşme</text>
      <text class="t-xs t-on-tip" x="82" y="98">metin metne</text>
      <text class="t-xs t-on-tip" x="82" y="114">birebir eşit mi?</text>

      <rect class="n-tip" x="159" y="30" width="124" height="96" rx="6" />
      <text class="t-xs t-b t-on-tip" x="221" y="52">Normalleştirilmiş</text>
      <text class="t-sm t-b t-on-tip" x="221" y="70">eşleşme</text>
      <text class="t-xs t-on-tip" x="221" y="98">harf, boşluk,</text>
      <text class="t-xs t-on-tip" x="221" y="114">noktalama atılır</text>

      <rect class="n" x="298" y="30" width="124" height="96" rx="6" />
      <text class="t-sm t-b" x="360" y="52">Benzerlik,</text>
      <text class="t-sm t-b" x="360" y="70">içerir</text>
      <text class="t-xs t-muted" x="360" y="98">ne kadar yakın,</text>
      <text class="t-xs t-muted" x="360" y="114">bilgi geçiyor mu?</text>

      <rect class="n-info" x="437" y="30" width="124" height="96" rx="6" />
      <text class="t-sm t-b t-on-info" x="499" y="52">LLM hakem</text>
      <text class="t-sm t-b t-on-info" x="499" y="70">+ rubrik</text>
      <text class="t-xs t-on-info" x="499" y="98">ölçüt başına not</text>
      <text class="t-xs t-on-info" x="499" y="114">ya da ikili seçim</text>

      <rect class="n-accent" x="576" y="30" width="124" height="96" rx="6" />
      <text class="t-sm t-b t-on-accent" x="638" y="52">İnsan</text>
      <text class="t-sm t-b t-on-accent" x="638" y="70">incelemesi</text>
      <text class="t-xs t-on-accent" x="638" y="98">uzmanlar,</text>
      <text class="t-xs t-on-accent" x="638" y="114">küçük örneklemle</text>

      <path class="l" d="M40 160 H680" marker-start="url(#peg13-ah)" marker-end="url(#peg13-ah)" />
      <text class="t-xs t-start" x="20" y="186">ucuz, hızlı, tekrarlanabilir</text>
      <text class="t-xs t-muted t-start" x="20" y="204">tek doğru cevaplı görevler</text>
      <text class="t-xs t-end" x="700" y="186">pahalı, yavaş, kendi hataları var</text>
      <text class="t-xs t-muted t-end" x="700" y="204">açık uçlu görevler</text>
    </svg>
  </DiagramFrame>
</template>
