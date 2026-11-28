<template>
  <DiagramFrame caption="Çarpım nicemlemenin kodlama adımı, sayfadaki Python örneğinin ilk vektörüyle. Sekiz boyutlu vektör m = 4 alt vektöre bölünür. Her alt vektörün kendi kod kitabı vardır (burada k* = 16 merkez). Her parça, kendi kitabındaki en yakın merkezin sırasıyla değiştirilir. Sonuçta 32 baytlık vektörün yerinde 4 baytlık bir kod kalır.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="vcg5-title vcg5-desc">
      <title id="vcg5-title">Çarpım nicemleme: alt vektörler, kod kitapları ve kod</title>
      <desc id="vcg5-desc">Üstte sekiz sayıdan oluşan bir vektör dört ikili gruba bölünmüş. Her grubun altında on altı noktalı bir kod kitabı kutusu var ve seçilen merkez vurgulu. En altta dört kod: 3, 11, 1 ve 15. Altta "32 bayt yerine 4 bayt" yazar.</desc>
      <defs>
        <marker id="vcg5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>
      <text class="t-xs t-muted" x="100" y="22">alt vektör 1</text>
      <rect class="n-info" x="40" y="34" width="60" height="32" />
      <text class="t-sm t-mono t-on-info" x="70" y="50">0,45</text>
      <rect class="n-info" x="100" y="34" width="60" height="32" />
      <text class="t-sm t-mono t-on-info" x="130" y="50">0,56</text>
      <path class="l" d="M100 68 V92" marker-end="url(#vcg5-ah)" />
      <rect class="n" x="40" y="96" width="120" height="112" rx="6" />
      <text class="t-xs t-b" x="100" y="112">kod kitabı 1</text>
      <circle class="dot" cx="64" cy="134" r="3" />
      <circle class="dot" cx="88" cy="134" r="3" />
      <circle class="dot" cx="112" cy="134" r="3" />
      <circle class="dot-accent" cx="136" cy="134" r="5" />
      <circle class="dot" cx="64" cy="154" r="3" />
      <circle class="dot" cx="88" cy="154" r="3" />
      <circle class="dot" cx="112" cy="154" r="3" />
      <circle class="dot" cx="136" cy="154" r="3" />
      <circle class="dot" cx="64" cy="174" r="3" />
      <circle class="dot" cx="88" cy="174" r="3" />
      <circle class="dot" cx="112" cy="174" r="3" />
      <circle class="dot" cx="136" cy="174" r="3" />
      <circle class="dot" cx="64" cy="194" r="3" />
      <circle class="dot" cx="88" cy="194" r="3" />
      <circle class="dot" cx="112" cy="194" r="3" />
      <circle class="dot" cx="136" cy="194" r="3" />
      <path class="l" d="M100 210 V234" marker-end="url(#vcg5-ah)" />
      <rect class="n-accent" x="70" y="238" width="60" height="34" rx="6" />
      <text class="t-lg t-mono t-on-accent" x="100" y="255">3</text>
      <text class="t-xs t-muted" x="270" y="22">alt vektör 2</text>
      <rect class="n-tip" x="210" y="34" width="60" height="32" />
      <text class="t-sm t-mono t-on-tip" x="240" y="50">0,92</text>
      <rect class="n-tip" x="270" y="34" width="60" height="32" />
      <text class="t-sm t-mono t-on-tip" x="300" y="50">0,47</text>
      <path class="l" d="M270 68 V92" marker-end="url(#vcg5-ah)" />
      <rect class="n" x="210" y="96" width="120" height="112" rx="6" />
      <text class="t-xs t-b" x="270" y="112">kod kitabı 2</text>
      <circle class="dot" cx="234" cy="134" r="3" />
      <circle class="dot" cx="258" cy="134" r="3" />
      <circle class="dot" cx="282" cy="134" r="3" />
      <circle class="dot" cx="306" cy="134" r="3" />
      <circle class="dot" cx="234" cy="154" r="3" />
      <circle class="dot" cx="258" cy="154" r="3" />
      <circle class="dot" cx="282" cy="154" r="3" />
      <circle class="dot" cx="306" cy="154" r="3" />
      <circle class="dot" cx="234" cy="174" r="3" />
      <circle class="dot" cx="258" cy="174" r="3" />
      <circle class="dot" cx="282" cy="174" r="3" />
      <circle class="dot-accent" cx="306" cy="174" r="5" />
      <circle class="dot" cx="234" cy="194" r="3" />
      <circle class="dot" cx="258" cy="194" r="3" />
      <circle class="dot" cx="282" cy="194" r="3" />
      <circle class="dot" cx="306" cy="194" r="3" />
      <path class="l" d="M270 210 V234" marker-end="url(#vcg5-ah)" />
      <rect class="n-accent" x="240" y="238" width="60" height="34" rx="6" />
      <text class="t-lg t-mono t-on-accent" x="270" y="255">11</text>
      <text class="t-xs t-muted" x="440" y="22">alt vektör 3</text>
      <rect class="n-info" x="380" y="34" width="60" height="32" />
      <text class="t-sm t-mono t-on-info" x="410" y="50">0,51</text>
      <rect class="n-info" x="440" y="34" width="60" height="32" />
      <text class="t-sm t-mono t-on-info" x="470" y="50">0,59</text>
      <path class="l" d="M440 68 V92" marker-end="url(#vcg5-ah)" />
      <rect class="n" x="380" y="96" width="120" height="112" rx="6" />
      <text class="t-xs t-b" x="440" y="112">kod kitabı 3</text>
      <circle class="dot" cx="404" cy="134" r="3" />
      <circle class="dot-accent" cx="428" cy="134" r="5" />
      <circle class="dot" cx="452" cy="134" r="3" />
      <circle class="dot" cx="476" cy="134" r="3" />
      <circle class="dot" cx="404" cy="154" r="3" />
      <circle class="dot" cx="428" cy="154" r="3" />
      <circle class="dot" cx="452" cy="154" r="3" />
      <circle class="dot" cx="476" cy="154" r="3" />
      <circle class="dot" cx="404" cy="174" r="3" />
      <circle class="dot" cx="428" cy="174" r="3" />
      <circle class="dot" cx="452" cy="174" r="3" />
      <circle class="dot" cx="476" cy="174" r="3" />
      <circle class="dot" cx="404" cy="194" r="3" />
      <circle class="dot" cx="428" cy="194" r="3" />
      <circle class="dot" cx="452" cy="194" r="3" />
      <circle class="dot" cx="476" cy="194" r="3" />
      <path class="l" d="M440 210 V234" marker-end="url(#vcg5-ah)" />
      <rect class="n-accent" x="410" y="238" width="60" height="34" rx="6" />
      <text class="t-lg t-mono t-on-accent" x="440" y="255">1</text>
      <text class="t-xs t-muted" x="610" y="22">alt vektör 4</text>
      <rect class="n-tip" x="550" y="34" width="60" height="32" />
      <text class="t-sm t-mono t-on-tip" x="580" y="50">0,18</text>
      <rect class="n-tip" x="610" y="34" width="60" height="32" />
      <text class="t-sm t-mono t-on-tip" x="640" y="50">0,51</text>
      <path class="l" d="M610 68 V92" marker-end="url(#vcg5-ah)" />
      <rect class="n" x="550" y="96" width="120" height="112" rx="6" />
      <text class="t-xs t-b" x="610" y="112">kod kitabı 4</text>
      <circle class="dot" cx="574" cy="134" r="3" />
      <circle class="dot" cx="598" cy="134" r="3" />
      <circle class="dot" cx="622" cy="134" r="3" />
      <circle class="dot" cx="646" cy="134" r="3" />
      <circle class="dot" cx="574" cy="154" r="3" />
      <circle class="dot" cx="598" cy="154" r="3" />
      <circle class="dot" cx="622" cy="154" r="3" />
      <circle class="dot" cx="646" cy="154" r="3" />
      <circle class="dot" cx="574" cy="174" r="3" />
      <circle class="dot" cx="598" cy="174" r="3" />
      <circle class="dot" cx="622" cy="174" r="3" />
      <circle class="dot" cx="646" cy="174" r="3" />
      <circle class="dot" cx="574" cy="194" r="3" />
      <circle class="dot" cx="598" cy="194" r="3" />
      <circle class="dot" cx="622" cy="194" r="3" />
      <circle class="dot-accent" cx="646" cy="194" r="5" />
      <path class="l" d="M610 210 V234" marker-end="url(#vcg5-ah)" />
      <rect class="n-accent" x="580" y="238" width="60" height="34" rx="6" />
      <text class="t-lg t-mono t-on-accent" x="610" y="255">15</text>
      <text class="t-sm" x="360" y="304">Önce: 8 sayı × 4 bayt (float32) = 32 bayt   →   Sonra: 4 kod × 1 bayt = 4 bayt</text>
    </svg>
  </DiagramFrame>
</template>
