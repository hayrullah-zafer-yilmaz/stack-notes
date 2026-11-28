<template>
  <DiagramFrame caption="“sonuc = fiyat * adet + kargo” ifadesinin değerlendirme ağacı (fiyat = 20, adet = 3, kargo = 15). Öncelik kuralı ağacın şeklini belirler: * düğümü + düğümünün altındadır. Motor ağacı soldan sağa ve yapraklardan köke doğru değerlendirir; numaralar bu sırayı, “→” ile gösterilen değerler her düğümün ürettiği sonucu gösterir. Atamanın sol tarafı bir değer değil, değerin yazılacağı yeri gösteren bir başvurudur.">
    <svg viewBox="0 0 720 380" role="img" aria-labelledby="a7-title a7-desc">
      <title id="a7-title">Bir ifadenin değerlendirme ağacı</title>
      <desc id="a7-desc">Kökte atama operatörü vardır. Sol çocuğu sonuc adıdır ve bir başvuru olarak ilk sırada değerlendirilir. Sağ çocuğu artı operatörüdür. Artının sol çocuğu çarpı operatörü, sağ çocuğu kargo adıdır. Çarpının çocukları fiyat ve adet adlarıdır. Değerlendirme sırası: 1 sonuc, 2 fiyat (20), 3 adet (3), 4 çarpma (60), 5 kargo (15), 6 toplama (75), 7 atama (75).</desc>

      <text class="t-b t-mono t-start" x="20" y="22">sonuc = fiyat * adet + kargo</text>
      <text class="t-xs t-muted t-start" x="20" y="44">fiyat = 20, adet = 3, kargo = 15</text>

      <path class="l" d="M360 76 L180 116" />
      <path class="l" d="M360 76 L500 116" />
      <path class="l" d="M500 152 L400 196" />
      <path class="l" d="M500 152 L620 196" />
      <path class="l" d="M400 232 L320 276" />
      <path class="l" d="M400 232 L480 276" />

      <rect class="n-accent" x="328" y="40" width="64" height="36" rx="6" />
      <text class="t-b t-mono t-on-accent" x="360" y="58">=</text>
      <rect class="n-strong" x="298" y="48" width="20" height="20" rx="10" />
      <text class="t-xs t-b" x="308" y="58">7</text>
      <text class="t-sm t-b t-tip t-start" x="400" y="58">→ 75</text>
      <rect class="n-info" x="125" y="116" width="110" height="36" rx="6" />
      <text class="t-b t-mono t-on-info" x="180" y="134">sonuc</text>
      <rect class="n-strong" x="95" y="124" width="20" height="20" rx="10" />
      <text class="t-xs t-b" x="105" y="134">1</text>
      <text class="t-xs t-muted" x="180" y="168">hedef (başvuru)</text>
      <rect class="n" x="468" y="116" width="64" height="36" rx="6" />
      <text class="t-b t-mono" x="500" y="134">+</text>
      <rect class="n-strong" x="438" y="124" width="20" height="20" rx="10" />
      <text class="t-xs t-b" x="448" y="134">6</text>
      <text class="t-sm t-b t-tip t-start" x="540" y="134">→ 75</text>
      <rect class="n" x="368" y="196" width="64" height="36" rx="6" />
      <text class="t-b t-mono" x="400" y="214">*</text>
      <rect class="n-strong" x="338" y="204" width="20" height="20" rx="10" />
      <text class="t-xs t-b" x="348" y="214">4</text>
      <text class="t-sm t-b t-tip t-start" x="440" y="214">→ 60</text>
      <rect class="n-info" x="565" y="196" width="110" height="36" rx="6" />
      <text class="t-b t-mono t-on-info" x="620" y="214">kargo</text>
      <rect class="n-strong" x="535" y="204" width="20" height="20" rx="10" />
      <text class="t-xs t-b" x="545" y="214">5</text>
      <text class="t-sm t-b t-tip" x="620" y="248">→ 15</text>
      <rect class="n-info" x="265" y="276" width="110" height="36" rx="6" />
      <text class="t-b t-mono t-on-info" x="320" y="294">fiyat</text>
      <rect class="n-strong" x="235" y="284" width="20" height="20" rx="10" />
      <text class="t-xs t-b" x="245" y="294">2</text>
      <text class="t-sm t-b t-tip" x="320" y="328">→ 20</text>
      <rect class="n-info" x="425" y="276" width="110" height="36" rx="6" />
      <text class="t-b t-mono t-on-info" x="480" y="294">adet</text>
      <rect class="n-strong" x="395" y="284" width="20" height="20" rx="10" />
      <text class="t-xs t-b" x="405" y="294">3</text>
      <text class="t-sm t-b t-tip" x="480" y="328">→ 3</text>

      <rect class="n-strong" x="20" y="348" width="20" height="20" rx="10" />
      <text class="t-xs t-b" x="30" y="358">n</text>
      <text class="t-xs t-start" x="48" y="358">değerlendirme sırası</text>
      <text class="t-sm t-b t-tip t-start" x="200" y="358">→ 75</text>
      <text class="t-xs t-start" x="240" y="358">düğümün ürettiği değer</text>
    </svg>
  </DiagramFrame>
</template>
