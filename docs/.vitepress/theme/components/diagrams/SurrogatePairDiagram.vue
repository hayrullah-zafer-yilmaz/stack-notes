<template>
  <DiagramFrame caption="JavaScript string'leri UTF-16 kod birimlerinden oluşur ve bir kod birimi en fazla 0xFFFF değerini tutar. Daha büyük bir kod noktası, 0x10000 çıkarılıp kalan 20 bit ikiye bölünerek iki kod birimiyle, yani bir vekil çiftiyle (surrogate pair) saklanır. Bu yüzden emoji gibi karakterlerin length değeri 2'dir.">
    <svg viewBox="0 0 720 292" role="img" aria-labelledby="e11-title e11-desc">
      <title id="e11-title">U+1F600 kod noktasının vekil çiftine dönüşmesi</title>
      <desc id="e11-desc">Soldan sağa: U+1F600 kod noktasından 0x10000 çıkarılır ve 20 bitlik 0xF600 elde edilir. Bu sayı ikiye bölünür: üst 10 bit 0x03D, alt 10 bit 0x200. Üst parçaya 0xD800 eklenince yüksek vekil 0xD83D, alt parçaya 0xDC00 eklenince düşük vekil 0xDE00 çıkar. Altta '\uD83D\uDE00' ile '\u{1F600}' değerlerinin eşit olduğu, length değerinin 2, yayma ile elde edilen dizinin uzunluğunun 1 olduğu yazar.</desc>
      <defs>
        <marker id="e11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="360" y="18">Gülen yüz emojisi (U+1F600) UTF-16'da iki kod birimiyle saklanır</text>

      <rect class="n-accent" x="20" y="80" width="150" height="70" rx="6" />
      <text class="t-xs t-on-accent" x="95" y="98">kod noktası</text>
      <text class="t t-mono t-b t-on-accent" x="95" y="120">U+1F600</text>
      <text class="t-xs t-on-accent" x="95" y="138">0xFFFF'ten büyük</text>
      <path class="l" d="M170 115 H196" marker-end="url(#e11-ah)" />

      <rect class="n" x="200" y="80" width="150" height="70" rx="6" />
      <text class="t-xs" x="275" y="98">0x10000 çıkarılır</text>
      <text class="t t-mono t-b" x="275" y="120">0x0F600</text>
      <text class="t-xs t-muted" x="275" y="138">20 bitlik sayı</text>

      <path class="l" d="M350 115 H368 V70 H386" marker-end="url(#e11-ah)" />
      <path class="l" d="M368 115 V160 H386" marker-end="url(#e11-ah)" />

      <rect class="n" x="390" y="40" width="150" height="60" rx="6" />
      <text class="t-xs t-muted" x="465" y="58">üst 10 bit</text>
      <text class="t t-mono t-b" x="465" y="80">0x03D</text>

      <rect class="n" x="390" y="130" width="150" height="60" rx="6" />
      <text class="t-xs t-muted" x="465" y="148">alt 10 bit</text>
      <text class="t t-mono t-b" x="465" y="170">0x200</text>

      <path class="l" d="M540 70 H566" marker-end="url(#e11-ah)" />
      <path class="l" d="M540 160 H566" marker-end="url(#e11-ah)" />

      <rect class="n-tip" x="570" y="40" width="130" height="60" rx="6" />
      <text class="t-xs t-on-tip" x="635" y="54">yüksek vekil</text>
      <text class="t-sm t-mono t-b t-on-tip" x="635" y="72">\uD83D</text>
      <text class="t-xs t-on-tip" x="635" y="89">0xD800 + 0x03D</text>

      <rect class="n-tip" x="570" y="130" width="130" height="60" rx="6" />
      <text class="t-xs t-on-tip" x="635" y="144">düşük vekil</text>
      <text class="t-sm t-mono t-b t-on-tip" x="635" y="162">\uDE00</text>
      <text class="t-xs t-on-tip" x="635" y="179">0xDC00 + 0x200</text>

      <rect class="n-plain" x="20" y="214" width="680" height="62" rx="6" />
      <text class="t-sm t-mono" x="360" y="234">'\uD83D\uDE00' === '\u{1F600}' // → true</text>
      <text class="t-sm t-mono" x="360" y="257">'\u{1F600}'.length // → 2     [...'\u{1F600}'].length // → 1</text>
    </svg>
  </DiagramFrame>
</template>
