<template>
  <DiagramFrame caption="LIME'ın fikri. Kara kutu modelin karar sınırı (kesintisiz eğri) karmaşıktır ve bütünüyle basit bir kuralla anlatılamaz. Ama açıklanan örneğin yakınında, kesikli çemberin içinde, sınır neredeyse düz bir çizgidir. LIME bu komşulukta modeli taklit eden basit doğrusal bir model kurar ve onu açıklama olarak sunar.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="yzi8-title yzi8-desc">
      <title id="yzi8-title">Yerel vekil model fikri</title>
      <desc id="yzi8-desc">Bir düzlemde iki sınıfa ait noktalar ve onları ayıran kıvrımlı bir karar sınırı. Ortadaki kırmızı nokta açıklanan örnektir. Onu çevreleyen kesikli çemberin içinde, sınıra teğet bir kesikli doğru yerel doğrusal modeli gösterir. Sağda açıklamalar yer alır.</desc>

      <rect class="n-plain" x="20" y="20" width="460" height="280" rx="6" />

      <path class="l" d="M40 285 C150 275 170 150 260 150 S380 45 465 32" />

      <circle class="n-ghost" cx="260" cy="150" r="72" />
      <path class="l-accent l-dash" d="M180 162 L340 138" />

      <circle class="dot-accent" cx="80" cy="120" r="5" />
      <circle class="dot-accent" cx="150" cy="70" r="5" />
      <circle class="dot-accent" cx="110" cy="210" r="5" />
      <circle class="dot-accent" cx="220" cy="105" r="5" />
      <circle class="dot-accent" cx="300" cy="95" r="5" />
      <circle class="dot-accent" cx="250" cy="60" r="5" />
      <circle class="dot-accent" cx="205" cy="135" r="5" />

      <circle class="dot" cx="200" cy="260" r="5" />
      <circle class="dot" cx="300" cy="190" r="5" />
      <circle class="dot" cx="400" cy="160" r="5" />
      <circle class="dot" cx="440" cy="250" r="5" />
      <circle class="dot" cx="330" cy="250" r="5" />
      <circle class="dot" cx="250" cy="200" r="5" />
      <circle class="dot" cx="420" cy="90" r="5" />

      <circle class="n-danger" cx="262" cy="160" r="8" />

      <path class="l" d="M500 52 H530" />
      <text class="t-sm t-start" x="540" y="44">karmaşık karar sınırı</text>
      <text class="t-sm t-start t-muted" x="540" y="62">(kara kutu model)</text>

      <path class="l-accent l-dash" d="M500 102 H530" />
      <text class="t-sm t-start" x="540" y="94">yerel doğrusal model</text>
      <text class="t-sm t-start t-muted" x="540" y="112">(LIME'ın açıklaması)</text>

      <circle class="n-ghost" cx="515" cy="152" r="12" />
      <text class="t-sm t-start" x="540" y="144">açıklamanın geçerli</text>
      <text class="t-sm t-start t-muted" x="540" y="162">olduğu komşuluk</text>

      <circle class="n-danger" cx="515" cy="200" r="8" />
      <text class="t-sm t-start" x="540" y="200">açıklanan örnek</text>

      <circle class="dot-accent" cx="515" cy="236" r="5" />
      <text class="t-sm t-start" x="540" y="236">modelin "onay" dediği</text>

      <circle class="dot" cx="515" cy="268" r="5" />
      <text class="t-sm t-start" x="540" y="268">modelin "ret" dediği</text>
    </svg>
  </DiagramFrame>
</template>
