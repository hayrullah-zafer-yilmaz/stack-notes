<template>
  <DiagramFrame caption="Sorgu noktası (2, 2) ve üç aday. A sorguyla tam aynı yöndedir ama kısadır; B biraz farklı yöndedir ama uzundur; C sorguya en az adımla ulaşılan adaydır. Sağdaki tablo, dört ölçünün bu üç adayı nasıl sıraladığını gösteriyor. Hiçbir iki sıralama aynı değil: hangi ölçüyü seçtiğiniz, hangi sonucu ilk göreceğinizi belirler.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="vcc2-title vcc2-desc">
      <title id="vcc2-title">Aynı sorgu, dört ölçü, dört sıralama</title>
      <desc id="vcc2-desc">Solda kareli bir düzlemde sorgu noktası (2, 2) ve A (1, 1), B (5, 4), C (2, 0.5) noktaları. Başlangıç noktasından sorgunun ve adayların yönlerini gösteren çizgiler var. Sağda bir tablo: kosinüs A, B, C; nokta çarpımı B, C, A; Öklid A, C, B; Manhattan C, A, B.</desc>

      <path class="n-ghost" d="M110 30 V280 M160 30 V280 M210 30 V280 M260 30 V280 M310 30 V280 M360 30 V280 M60 230 H360 M60 180 H360 M60 130 H360 M60 80 H360 M60 30 H360" />
      <path class="l-axis" d="M60 280 H360" />
      <path class="l-axis" d="M60 280 V30" />
      <text class="t-xs t-muted" x="110" y="296">1</text>
      <text class="t-xs t-muted" x="160" y="296">2</text>
      <text class="t-xs t-muted" x="210" y="296">3</text>
      <text class="t-xs t-muted" x="260" y="296">4</text>
      <text class="t-xs t-muted" x="310" y="296">5</text>
      <text class="t-xs t-muted" x="46" y="230">1</text>
      <text class="t-xs t-muted" x="46" y="180">2</text>
      <text class="t-xs t-muted" x="46" y="130">3</text>
      <text class="t-xs t-muted" x="46" y="80">4</text>

      <path class="l-info l-dash" d="M60 280 L310 80" />
      <path class="l-info l-dash" d="M60 280 L160 255" />
      <path class="l-accent" d="M60 280 L160 180" />

      <circle class="dot" cx="110" cy="230" r="6" />
      <circle class="dot" cx="310" cy="80" r="6" />
      <circle class="dot" cx="160" cy="255" r="6" />
      <circle class="dot-accent" cx="160" cy="180" r="7" />

      <text class="t-sm t-mono t-end" x="100" y="216">A (1, 1)</text>
      <text class="t-sm t-mono t-end" x="300" y="66">B (5, 4)</text>
      <text class="t-sm t-mono t-start" x="172" y="262">C (2, 0.5)</text>
      <text class="t-sm t-b t-accent t-end" x="150" y="164">sorgu (2, 2)</text>

      <rect class="n" x="400" y="40" width="300" height="240" rx="6" />
      <text class="t-b" x="550" y="64">Aynı sorgu, dört sıralama</text>
      <path class="l-thin l" d="M416 84 H684" />
      <text class="t-sm t-muted t-start" x="420" y="104">ölçü</text>
      <text class="t-sm t-muted" x="610" y="104">1.</text>
      <text class="t-sm t-muted" x="640" y="104">2.</text>
      <text class="t-sm t-muted" x="670" y="104">3.</text>
      <text class="t-sm t-start" x="420" y="140">Kosinüs</text>
      <text class="t-sm t-b" x="610" y="140">A</text>
      <text class="t-sm t-b" x="640" y="140">B</text>
      <text class="t-sm t-b" x="670" y="140">C</text>
      <text class="t-sm t-start" x="420" y="176">Nokta çarpımı</text>
      <text class="t-sm t-b" x="610" y="176">B</text>
      <text class="t-sm t-b" x="640" y="176">C</text>
      <text class="t-sm t-b" x="670" y="176">A</text>
      <text class="t-sm t-start" x="420" y="212">Öklid uzaklığı</text>
      <text class="t-sm t-b" x="610" y="212">A</text>
      <text class="t-sm t-b" x="640" y="212">C</text>
      <text class="t-sm t-b" x="670" y="212">B</text>
      <text class="t-sm t-start" x="420" y="248">Manhattan uzaklığı</text>
      <text class="t-sm t-b" x="610" y="248">C</text>
      <text class="t-sm t-b" x="640" y="248">A</text>
      <text class="t-sm t-b" x="670" y="248">B</text>
    </svg>
  </DiagramFrame>
</template>
