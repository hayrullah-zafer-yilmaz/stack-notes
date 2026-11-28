<template>
  <DiagramFrame caption="ECMA-262'de bir deyim listesinin her öğesi ya bir Statement ya da bir Declaration'dır. var tarihsel nedenle Statement grubundadır; let, const, class ve fonksiyon bildirimleri Declaration grubundadır. if, for, while, do ve etiketli deyimlerin gövdesi yalnızca bir Statement kabul ettiği için bu konumlara bildirim yazılamaz. import ve export ise yalnızca modüllerin en üst düzeyinde geçerlidir.">
    <svg viewBox="0 0 720 362" role="img" aria-labelledby="a11-title a11-desc">
      <title id="a11-title">Statement ve Declaration ayrımı</title>
      <desc id="a11-desc">Üstte StatementListItem kutusu iki dala ayrılır: solda Statement, sağda Declaration. Statement altında var, ifade deyimi, blok, boş deyim, if, switch, döngüler, return ve try sıralanır. Declaration altında function, function yıldız, async function, class, let ve const sıralanır. Sağ üstte ayrı bir kutuda import ve export'un yalnızca modül üst düzeyinde geçerli olduğu yazar. Altta turuncu bir kutu tek deyim konumunu anlatır: Statement dalından gelen ok kabul edildiğini, Declaration dalından gelen kesikli kırmızı ok kabul edilmediğini gösterir.</desc>
      <defs>
        <marker id="a11-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="a11-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="40" y="16" width="420" height="48" rx="6" />
      <text class="t-b t-mono" x="250" y="34">StatementListItem</text>
      <text class="t-xs t-muted" x="250" y="52">betik ve fonksiyon gövdesi, blok, case maddesi</text>

      <rect class="n-info" x="480" y="16" width="210" height="48" rx="6" />
      <text class="t-b t-on-info" x="585" y="34">import · export</text>
      <text class="t-xs t-on-info" x="585" y="52">yalnızca modül üst düzeyi</text>

      <path class="l" d="M250 64 L190 100" />
      <path class="l" d="M250 64 L540 100" />

      <rect class="n" x="40" y="100" width="300" height="40" rx="6" />
      <text class="t-b t-mono" x="190" y="120">Statement</text>
      <path class="l" d="M190 140 V150" />
      <rect class="n-plain" x="40" y="150" width="300" height="28" rx="4" />
      <text class="t-sm t-b" x="190" y="164">var (VariableStatement)</text>
      <rect class="n-plain" x="40" y="184" width="300" height="28" rx="4" />
      <text class="t-sm" x="190" y="198">ifade deyimi · blok · boş deyim</text>
      <rect class="n-plain" x="40" y="218" width="300" height="28" rx="4" />
      <text class="t-sm" x="190" y="232">if · switch · döngüler · return · try…</text>

      <rect class="n-accent" x="390" y="100" width="300" height="40" rx="6" />
      <text class="t-b t-mono t-on-accent" x="540" y="120">Declaration</text>
      <path class="l" d="M540 140 V150" />
      <rect class="n-plain" x="390" y="150" width="300" height="28" rx="4" />
      <text class="t-sm" x="540" y="164">function · function* · async function</text>
      <rect class="n-plain" x="390" y="184" width="300" height="28" rx="4" />
      <text class="t-sm" x="540" y="198">class (ClassDeclaration)</text>
      <rect class="n-plain" x="390" y="218" width="300" height="28" rx="4" />
      <text class="t-sm" x="540" y="232">let · const (LexicalDeclaration)</text>

      <path class="l-tip" d="M190 246 V286" marker-end="url(#a11-ah-tip)" />
      <text class="t-xs t-b t-tip t-start" x="200" y="266">✓ kabul edilir</text>
      <path class="l-danger l-dash" d="M540 246 V286" marker-end="url(#a11-ah-danger)" />
      <text class="t-xs t-b t-danger t-start" x="550" y="266">✗ kabul edilmez</text>

      <rect class="n-warn" x="40" y="290" width="650" height="56" rx="6" />
      <text class="t-sm t-b t-on-warn" x="365" y="308">Tek deyim konumu: if / else / for / while / do gövdesi, etiketli deyim</text>
      <text class="t-sm t-mono t-on-warn" x="365" y="330">if (x) let y = 1   →   SyntaxError</text>
    </svg>
  </DiagramFrame>
</template>
