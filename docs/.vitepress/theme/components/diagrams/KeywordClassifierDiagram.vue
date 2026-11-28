<template>
  <DiagramFrame caption="Lexer if, of, let ya da toplam gibi her sözcüğü aynı türden bir IdentifierName token'ı olarak üretir. Bu sözcüğün anahtar sözcük mü yoksa ad mı olduğuna, dilbilgisi kuralları ve kodun bulunduğu bağlam (katı mod, modül, async fonksiyon, üreteç) bakılarak parser aşamasında karar verilir.">
    <svg viewBox="0 0 720 420" role="img" aria-labelledby="b5-title b5-desc">
      <title id="b5-title">Bir sözcüğün anahtar sözcük mü ad mı olduğuna karar verme</title>
      <desc id="b5-desc">Yukarıdan aşağı üç soru sırayla sorulur. Birinci soru: her zaman ayrılmış bir sözcük mü? Evet ise sözcük anahtar sözcüktür ve ad olamaz. Hayır ise ikinci soru: bu bağlamda ayrılmış mı? Evet ise bu bağlamda ad olamaz. Hayır ise üçüncü soru: dilbilgisi bu konumda bu sözcüğü bekliyor mu? Evet ise bağlamsal anahtar sözcüktür. Hayır ise sıradan bir tanımlayıcıdır.</desc>
      <defs>
        <marker id="b5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="16" width="300" height="48" rx="6" />
      <text class="t-sm t-b" x="170" y="33">Lexer bir IdentifierName okudu</text>
      <text class="t-xs t-mono t-muted" x="170" y="51">if · of · let · await · toplam …</text>
      <path class="l" d="M170 64 V86" marker-end="url(#b5-ah)" />

      <rect class="n" x="20" y="90" width="300" height="56" rx="6" />
      <text class="t-sm t-b" x="170" y="110">Her zaman ayrılmış bir sözcük mü?</text>
      <text class="t-xs t-mono t-muted" x="170" y="128">if, class, return, true, null, enum …</text>

      <path class="l" d="M320 118 H416" marker-end="url(#b5-ah)" />
      <text class="t-xs t-muted" x="368" y="108">evet</text>
      <rect class="n-danger" x="420" y="90" width="280" height="56" rx="6" />
      <text class="t-sm t-b t-on-danger" x="560" y="110">Anahtar sözcük: ad olamaz</text>
      <text class="t-xs t-mono t-on-danger" x="560" y="128">let if = 1 → SyntaxError</text>

      <path class="l" d="M170 146 V172" marker-end="url(#b5-ah)" />
      <text class="t-xs t-muted t-start" x="180" y="160">hayır</text>

      <rect class="n" x="20" y="176" width="300" height="56" rx="6" />
      <text class="t-sm t-b" x="170" y="196">Bu bağlamda ayrılmış mı?</text>
      <text class="t-xs t-mono t-muted" x="170" y="214">await, yield, katı modda let/static …</text>

      <path class="l" d="M320 204 H416" marker-end="url(#b5-ah)" />
      <text class="t-xs t-muted" x="368" y="194">evet</text>
      <rect class="n-warn" x="420" y="176" width="280" height="56" rx="6" />
      <text class="t-sm t-b t-on-warn" x="560" y="196">Bu bağlamda ad olamaz</text>
      <text class="t-xs t-mono t-on-warn" x="560" y="214">async içinde var await → SyntaxError</text>

      <path class="l" d="M170 232 V258" marker-end="url(#b5-ah)" />
      <text class="t-xs t-muted t-start" x="180" y="246">hayır</text>

      <rect class="n" x="20" y="262" width="300" height="56" rx="6" />
      <text class="t-sm t-b" x="170" y="282">Dilbilgisi burada bu sözcüğü bekliyor mu?</text>
      <text class="t-xs t-mono t-muted" x="170" y="300">for (x of y) · get ad() {} · import x from</text>

      <path class="l" d="M320 290 H416" marker-end="url(#b5-ah)" />
      <text class="t-xs t-muted" x="368" y="280">evet</text>
      <rect class="n-accent" x="420" y="262" width="280" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="560" y="282">Bağlamsal anahtar sözcük</text>
      <text class="t-xs t-mono t-on-accent" x="560" y="300">of burada for…of'un parçası</text>

      <path class="l" d="M170 318 V344" marker-end="url(#b5-ah)" />
      <text class="t-xs t-muted t-start" x="180" y="332">hayır</text>

      <rect class="n-tip" x="20" y="348" width="300" height="56" rx="6" />
      <text class="t-sm t-b t-on-tip" x="170" y="368">Sıradan tanımlayıcı</text>
      <text class="t-xs t-mono t-on-tip" x="170" y="386">let of = 1 · let toplam = 0 → geçerli</text>

      <rect class="n-ghost" x="420" y="348" width="280" height="56" rx="6" />
      <text class="t-xs t-muted" x="560" y="366">Aynı sözcük (ör. of, get, async) bir</text>
      <text class="t-xs t-muted" x="560" y="384">satırda anahtar, öbüründe ad olabilir.</text>
    </svg>
  </DiagramFrame>
</template>
