<template>
  <DiagramFrame caption="Lexer kaynak metni karakter karakter okur. Boşluklar ve yorumlar token olmaz, atılır; ayrıştırıcıya yalnızca token dizisi gider. Satır sonları da atılır ama otomatik noktalı virgül ekleme (ASI) için orada bir satır sonu olduğu not edilir.">
    <svg viewBox="0 0 720 324" role="img" aria-labelledby="c1-title c1-desc">
      <title id="c1-title">Lexer yorumları boşluk gibi atar</title>
      <desc id="c1-desc">Üstte iki satırlık kaynak metin vardır: "let toplam = 0 // başlangıç değeri" ve "/* sayaç */ toplam++". Metin sözcük çözümleyiciye girer. Çıkışta solda atılan öğeler (boşluklar, iki yorum, satır sonu), sağda ayrıştırıcıya giden altı token yer alır: let, toplam, =, 0, toplam, ++.</desc>
      <defs>
        <marker id="c1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-muted t-start" x="20" y="16">Kaynak metin: motorun okuduğu karakter dizisi</text>
      <rect class="n" x="20" y="28" width="680" height="64" rx="6" />
      <text class="t-mono t-start" x="40" y="50">let toplam = 0 <tspan class="t-warn">// başlangıç değeri</tspan></text>
      <text class="t-mono t-start" x="40" y="74"><tspan class="t-warn">/* sayaç */</tspan> toplam++</text>

      <path class="l" d="M360 92 V116" marker-end="url(#c1-ah)" />

      <rect class="n-accent" x="230" y="120" width="260" height="44" rx="6" />
      <text class="t-b t-on-accent" x="360" y="142">Sözcük çözümleyici (lexer)</text>

      <path class="l" d="M300 164 V182 H170 V204" marker-end="url(#c1-ah)" />
      <path class="l" d="M420 164 V182 H520 V204" marker-end="url(#c1-ah)" />

      <rect class="n-ghost" x="20" y="208" width="300" height="104" rx="6" />
      <text class="t-b" x="170" y="228">Atılır (token olmaz)</text>
      <text class="t-sm t-start" x="36" y="252">boşluklar ve sekmeler (WhiteSpace)</text>
      <text class="t-sm t-start t-warn" x="36" y="272">yorumlar: // … ve /* … */</text>
      <text class="t-sm t-start" x="36" y="292">satır sonu: yalnızca ASI için not edilir</text>

      <rect class="n" x="340" y="208" width="360" height="104" rx="6" />
      <text class="t-b" x="520" y="228">Token dizisi (ayrıştırıcıya gider)</text>

      <rect class="n-plain" x="356" y="248" width="40" height="32" rx="4" />
      <text class="t-mono" x="376" y="264">let</text>
      <rect class="n-plain" x="404" y="248" width="68" height="32" rx="4" />
      <text class="t-mono" x="438" y="264">toplam</text>
      <rect class="n-plain" x="480" y="248" width="28" height="32" rx="4" />
      <text class="t-mono" x="494" y="264">=</text>
      <rect class="n-plain" x="516" y="248" width="28" height="32" rx="4" />
      <text class="t-mono" x="530" y="264">0</text>
      <rect class="n-plain" x="552" y="248" width="68" height="32" rx="4" />
      <text class="t-mono" x="586" y="264">toplam</text>
      <rect class="n-plain" x="628" y="248" width="36" height="32" rx="4" />
      <text class="t-mono" x="646" y="264">++</text>

      <text class="t-xs t-muted" x="520" y="298">6 token; yorumlardan hiçbir iz kalmaz</text>
    </svg>
  </DiagramFrame>
</template>
