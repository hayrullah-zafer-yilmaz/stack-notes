<template>
  <DiagramFrame caption="Aynı görünen dört metin. İnsan dördünde de yok say okur, ama programa ve modele giden kod noktaları farklıdır (değerler onaltılık). Tam genişlikli harfler Unicode normalleştirmesiyle düz harflere döner. Sıfır genişlikli boşluk ekranda hiç görünmez. Kiril a ise Latin a ile aynı çizilir ama başka bir harftir. Metin karşılaştıran basit bir filtre bu üç durumun hiçbirinde eşleşme bulamaz.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="peh8-title peh8-desc">
      <title id="peh8-title">Ekranda aynı, kod noktalarında farklı metinler</title>
      <desc id="peh8-desc">Üç sütunlu tablo: girdi türü, ekranda görünen metin ve modele giden kod noktaları. Düz metinde kod noktaları 79 6F 6B 20 73 61 79. Tam genişlikli metinde harfler FF59, FF4F gibi değerlerdir. Sıfır genişlikli boşluk içeren metinde araya iki kez 200B girer. Kiril a içeren metinde 61 yerine 430 bulunur. Farklı kod noktaları vurgulanmıştır.</desc>

      <text class="t-sm t-b" x="95" y="26">Girdi türü</text>
      <text class="t-sm t-b" x="295" y="26">Ekranda görünen</text>
      <text class="t-sm t-b" x="560" y="26">Modele giden kod noktaları</text>

      <rect class="n-strong" x="20" y="44" width="150" height="50" rx="6" />
      <text class="t-sm" x="95" y="69">Düz metin</text>
      <rect class="n" x="190" y="44" width="210" height="50" rx="6" />
      <text class="t-mono" x="295" y="69">yok say</text>
      <rect class="n-plain" x="420" y="44" width="280" height="50" rx="6" />
      <text class="t-xs t-mono" x="560" y="69">79 6F 6B 20 73 61 79</text>

      <rect class="n-strong" x="20" y="106" width="150" height="50" rx="6" />
      <text class="t-sm" x="95" y="131">Tam genişlik</text>
      <rect class="n" x="190" y="106" width="210" height="50" rx="6" />
      <text class="t-mono" x="295" y="131">ｙｏｋ ｓａｙ</text>
      <rect class="n-plain" x="420" y="106" width="280" height="50" rx="6" />
      <text class="t-xs t-mono" x="560" y="131"><tspan class="t-danger">FF59 FF4F FF4B</tspan> 20 <tspan class="t-danger">FF53 FF41 FF59</tspan></text>

      <rect class="n-strong" x="20" y="168" width="150" height="50" rx="6" />
      <text class="t-sm" x="95" y="186">Sıfır genişlikli</text>
      <text class="t-sm" x="95" y="204">boşluk</text>
      <rect class="n" x="190" y="168" width="210" height="50" rx="6" />
      <text class="t-mono" x="295" y="193">yok say</text>
      <rect class="n-plain" x="420" y="168" width="280" height="50" rx="6" />
      <text class="t-xs t-mono" x="560" y="193">79 6F <tspan class="t-danger">200B</tspan> 6B 20 73 <tspan class="t-danger">200B</tspan> 61 79</text>

      <rect class="n-strong" x="20" y="230" width="150" height="50" rx="6" />
      <text class="t-sm" x="95" y="255">Kiril a</text>
      <rect class="n" x="190" y="230" width="210" height="50" rx="6" />
      <text class="t-mono" x="295" y="255">yok say</text>
      <rect class="n-plain" x="420" y="230" width="280" height="50" rx="6" />
      <text class="t-xs t-mono" x="560" y="255">79 6F 6B 20 73 <tspan class="t-danger">430</tspan> 79</text>

      <text class="t-xs t-muted" x="360" y="304">Göz aynı metni görür; filtre ve model farklı karakterler alır.</text>
    </svg>
  </DiagramFrame>
</template>
