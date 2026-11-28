<template>
  <DiagramFrame caption="a (1, 2) ile b (4, 6) arasındaki Öklid uzaklığı, iki noktayı birleştiren düz çizginin uzunluğudur. Yatay fark 3, dikey fark 4 birimdir; bu iki fark bir dik üçgenin dik kenarlarını oluşturur. Pisagor bağıntısına göre uzun kenar √(3² + 4²) = √25 = 5 birimdir.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="vcc6-title vcc6-desc">
      <title id="vcc6-title">Öklid uzaklığı ve Pisagor bağıntısı</title>
      <desc id="vcc6-desc">Kareli düzlemde a (1, 2) ve b (4, 6) noktaları. Aralarında düz bir çizgi ve bu çizginin uzun kenar olduğu bir dik üçgen var: yatay kenar 3, dikey kenar 4, uzun kenar 5. Sağdaki kutuda hesap adımları: farklar 3 ve 4, karelerin toplamı 25, karekök 5.</desc>

      <path class="n-ghost" d="M100 50 V290 M140 50 V290 M180 50 V290 M220 50 V290 M260 50 V290 M60 250 H280 M60 210 H280 M60 170 H280 M60 130 H280 M60 90 H280 M60 50 H280" />
      <path class="l-axis" d="M60 290 H280" />
      <path class="l-axis" d="M60 290 V40" />
      <text class="t-xs t-muted" x="100" y="304">1</text>
      <text class="t-xs t-muted" x="220" y="304">4</text>
      <text class="t-xs t-muted" x="46" y="210">2</text>
      <text class="t-xs t-muted" x="46" y="50">6</text>

      <path class="l-info l-dash" d="M100 210 H220 V50" />
      <path class="l" d="M208 210 V198 H220" />
      <path class="l-accent" d="M100 210 L220 50" />
      <circle class="dot-accent" cx="100" cy="210" r="6" />
      <circle class="dot-accent" cx="220" cy="50" r="6" />
      <text class="t-sm t-mono t-b t-end" x="90" y="196">a (1, 2)</text>
      <text class="t-sm t-mono t-b t-end" x="208" y="40">b (4, 6)</text>
      <text class="t-sm t-info" x="160" y="226">3</text>
      <text class="t-sm t-info" x="236" y="130">4</text>
      <text class="t-sm t-b t-accent t-end" x="150" y="122">5</text>

      <rect class="n" x="330" y="50" width="370" height="230" rx="6" />
      <text class="t-b" x="515" y="76">Hesap adımları</text>
      <text class="t-sm t-start" x="350" y="112">1. Farklar</text>
      <text class="t-sm t-mono t-end" x="680" y="112">4 − 1 = 3,  6 − 2 = 4</text>
      <text class="t-sm t-start" x="350" y="148">2. Kareler</text>
      <text class="t-sm t-mono t-end" x="680" y="148">3² = 9,  4² = 16</text>
      <text class="t-sm t-start" x="350" y="184">3. Toplam</text>
      <text class="t-sm t-mono t-end" x="680" y="184">9 + 16 = 25</text>
      <text class="t-sm t-start" x="350" y="220">4. Karekök</text>
      <text class="t-sm t-mono t-b t-accent t-end" x="680" y="220">√25 = 5</text>
      <text class="t-xs t-muted" x="515" y="256">2. ve 3. adımın sonucu (25): karesel Öklid uzaklığı</text>
    </svg>
  </DiagramFrame>
</template>
