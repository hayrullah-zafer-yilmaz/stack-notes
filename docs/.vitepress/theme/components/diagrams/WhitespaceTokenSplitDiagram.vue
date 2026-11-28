<template>
  <DiagramFrame caption="Lexer her adımda en uzun token'ı seçer (en uzun eşleşme). Boşluk yoksa a++b içindeki iki artı ++ token'ı olur ve b ortada kalır; boşluk iki artıyı ayırır. Aynı biçimde 1.toString() içinde nokta sayının ondalık noktası sayılır; boşluk sayıyı bitirir ve noktayı özellik erişimine bırakır.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="c10-title c10-desc">
      <title id="c10-title">Boşluk token sınırını nasıl değiştirir?</title>
      <desc id="c10-desc">Dört satır karşılaştırılır. "a + +b" a, artı, artı, b token'larına ayrılır ve a + (+b) olarak 7 verir. "a++b" a, artı artı, b token'larına ayrılır ve SyntaxError verir. "1.toString()" önce "1." sayısı olarak okunur, hemen ardından gelen toString hataya yol açar: SyntaxError. "1 .toString()" 1, nokta, toString, açma ve kapama parantezi token'larına ayrılır ve "1" sonucunu verir.</desc>
      <defs>
        <marker id="c10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="95" y="16">Kaynak</text>
      <text class="t-xs t-muted" x="360" y="16">Lexer'ın token'ları (en uzun eşleşme)</text>
      <text class="t-xs t-muted" x="626" y="16">Sonuç</text>

      <rect class="n" x="20" y="32" width="150" height="36" rx="4" />
      <text class="t-mono" x="95" y="50">a + +b</text>
      <path class="l" d="M170 50 H196" marker-end="url(#c10-ah)" />
      <rect class="n-plain" x="200" y="36" width="28" height="28" rx="3" />
      <text class="t-mono" x="214" y="50">a</text>
      <rect class="n-plain" x="234" y="36" width="28" height="28" rx="3" />
      <text class="t-mono" x="248" y="50">+</text>
      <rect class="n-plain" x="268" y="36" width="28" height="28" rx="3" />
      <text class="t-mono" x="282" y="50">+</text>
      <rect class="n-plain" x="302" y="36" width="28" height="28" rx="3" />
      <text class="t-mono" x="316" y="50">b</text>
      <path class="l" d="M524 50 H548" marker-end="url(#c10-ah)" />
      <rect class="n-tip" x="552" y="32" width="148" height="36" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="626" y="50">a + (+b) → 7</text>

      <rect class="n" x="20" y="84" width="150" height="36" rx="4" />
      <text class="t-mono" x="95" y="102">a++b</text>
      <path class="l" d="M170 102 H196" marker-end="url(#c10-ah)" />
      <rect class="n-plain" x="200" y="88" width="28" height="28" rx="3" />
      <text class="t-mono" x="214" y="102">a</text>
      <rect class="n-warn" x="234" y="88" width="36" height="28" rx="3" />
      <text class="t-mono t-on-warn" x="252" y="102">++</text>
      <rect class="n-plain" x="276" y="88" width="28" height="28" rx="3" />
      <text class="t-mono" x="290" y="102">b</text>
      <text class="t-xs t-muted t-start" x="316" y="102">"a++" ile "b" yan yana: anlamsız</text>
      <path class="l" d="M524 102 H548" marker-end="url(#c10-ah)" />
      <rect class="n-danger" x="552" y="84" width="148" height="36" rx="4" />
      <text class="t-sm t-on-danger" x="626" y="102">SyntaxError</text>

      <rect class="n" x="20" y="136" width="150" height="36" rx="4" />
      <text class="t-mono" x="95" y="154">1.toString()</text>
      <path class="l" d="M170 154 H196" marker-end="url(#c10-ah)" />
      <rect class="n-warn" x="200" y="140" width="32" height="28" rx="3" />
      <text class="t-mono t-on-warn" x="216" y="154">1.</text>
      <rect class="n-danger" x="238" y="140" width="80" height="28" rx="3" />
      <text class="t-mono t-on-danger" x="278" y="154">toString</text>
      <text class="t-xs t-muted t-start" x="330" y="154">sayıya bitişik ad olamaz</text>
      <path class="l" d="M524 154 H548" marker-end="url(#c10-ah)" />
      <rect class="n-danger" x="552" y="136" width="148" height="36" rx="4" />
      <text class="t-sm t-on-danger" x="626" y="154">SyntaxError</text>

      <rect class="n" x="20" y="188" width="150" height="36" rx="4" />
      <text class="t-mono" x="95" y="206">1 .toString()</text>
      <path class="l" d="M170 206 H196" marker-end="url(#c10-ah)" />
      <rect class="n-plain" x="200" y="192" width="28" height="28" rx="3" />
      <text class="t-mono" x="214" y="206">1</text>
      <rect class="n-plain" x="234" y="192" width="24" height="28" rx="3" />
      <text class="t-mono" x="246" y="206">.</text>
      <rect class="n-plain" x="264" y="192" width="80" height="28" rx="3" />
      <text class="t-mono" x="304" y="206">toString</text>
      <rect class="n-plain" x="350" y="192" width="24" height="28" rx="3" />
      <text class="t-mono" x="362" y="206">(</text>
      <rect class="n-plain" x="380" y="192" width="24" height="28" rx="3" />
      <text class="t-mono" x="392" y="206">)</text>
      <path class="l" d="M524 206 H548" marker-end="url(#c10-ah)" />
      <rect class="n-tip" x="552" y="188" width="148" height="36" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="626" y="206">→ "1"</text>
    </svg>
  </DiagramFrame>
</template>
