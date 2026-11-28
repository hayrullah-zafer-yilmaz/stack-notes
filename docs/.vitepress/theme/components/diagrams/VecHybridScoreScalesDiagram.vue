<template>
  <DiagramFrame caption="Aynı adayların iki aramadaki puanları çok farklı ölçeklerde. Anahtar sözcük puanları 0'dan birkaç birime yayılırken kosinüs benzerlikleri 0,94 ile 1 arasına sıkışıyor; ham puanları toplarsanız anahtar sözcük puanı sonucu belirler. Min-maks normalleştirmesi iki ölçeği 0 ile 1 arasına taşır ama kosinüsteki 0,06'lık küçük farkı 0 ile 1 arasındaki koca bir farka dönüştürür.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="vce14-title vce14-desc">
      <title id="vce14-title">Anahtar sözcük ve vektör puanlarının ölçekleri</title>
      <desc id="vce14-desc">Üç yatay eksen. Birincide anahtar sözcük puanları: d7 3,95, d2 4,20, d1 6,99. İkincide kosinüs benzerlikleri: dört belge 0,94 ile 1 arasında sağ uca sıkışmış. Üçüncüde min-maks sonrası kosinüs: d8 0, d1 0,61, d3 0,93, d2 1.</desc>

      <text class="t-sm t-b t-start" x="20" y="62">Anahtar sözcük puanı</text>
      <text class="t-xs t-muted t-start" x="20" y="80">ham, 0 ile 8 arası</text>
      <path class="l-axis" d="M260 70 H680" />
      <text class="t-xs t-muted" x="260" y="88">0</text>
      <text class="t-xs t-muted" x="680" y="88">8</text>
      <circle class="dot-accent" cx="626.9" cy="70" r="5" />
      <text class="t-xs t-mono" x="626.9" y="54">d1</text>
      <circle class="dot" cx="480.4" cy="70" r="5" />
      <text class="t-xs t-mono" x="480.4" y="54">d2</text>
      <circle class="dot" cx="467.4" cy="70" r="5" />
      <text class="t-xs t-mono" x="467.4" y="88">d7</text>
      <text class="t-sm t-b t-start" x="20" y="162">Kosinüs benzerliği</text>
      <text class="t-xs t-muted t-start" x="20" y="180">ham, 0 ile 1 arası</text>
      <path class="l-axis" d="M260 170 H680" />
      <text class="t-xs t-muted" x="260" y="188">0</text>
      <text class="t-xs t-muted" x="680" y="188">1</text>
      <circle class="dot" cx="654.8" cy="170" r="5" />
      <circle class="dot-accent" cx="670.0" cy="170" r="5" />
      <circle class="dot" cx="677.9" cy="170" r="5" />
      <circle class="dot" cx="679.6" cy="170" r="5" />
      <text class="t-sm t-b t-start" x="20" y="262">Kosinüs, min-maks sonrası</text>
      <text class="t-xs t-muted t-start" x="20" y="280">0,94 → 0 ve 0,999 → 1</text>
      <path class="l-axis" d="M260 270 H680" />
      <text class="t-xs t-muted" x="260" y="288">0</text>
      <text class="t-xs t-muted" x="680" y="288">1</text>
      <circle class="dot" cx="260.0" cy="270" r="5" />
      <text class="t-xs t-mono" x="260.0" y="254">d8</text>
      <circle class="dot-accent" cx="516.2" cy="270" r="5" />
      <text class="t-xs t-mono" x="516.2" y="254">d1</text>
      <circle class="dot" cx="651.4" cy="270" r="5" />
      <text class="t-xs t-mono" x="651.4" y="254">d3</text>
      <circle class="dot" cx="680.0" cy="270" r="5" />
      <text class="t-xs t-mono" x="680.0" y="254">d2</text>
      <path class="l l-thin" d="M648 150 H682" />
      <text class="t-xs t-muted t-end" x="640" y="150">d8, d1, d3, d2 hep burada</text>
    </svg>
  </DiagramFrame>
</template>
