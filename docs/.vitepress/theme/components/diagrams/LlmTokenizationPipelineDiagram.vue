<template>
  <DiagramFrame caption="Tokenizasyon hattının dört adımı, bu sayfadaki küçük Python tokenizer'ı üzerinde. Metin önce normalleştirilir, sonra kelimelere ve noktalamaya ön bölme yapılır. BPE modeli her parçayı öğrendiği birleştirmelerle token'lara ayırır. Son adımda token'lar kimlik numaralarına çevrilir ve başa ve sona özel token'lar eklenir. Sözlükte bulunmayan ünlem işareti &lt;unk&gt; olur.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="lmn11-title lmn11-desc">
      <title id="lmn11-title">Tokenizasyon hattı: Evlerimizden okula!</title>
      <desc id="lmn11-desc">Solda alt alta beş adım, sağda her adımın çıktısı. Ham metin: Evlerimizden okula!. Normalleştirme: evlerimizden okula!. Ön bölme: evlerimizden, okula, ünlem. BPE modeli: evlerimiz, den, okul, a, ünlem. Kimlikler ve özel token'lar: 0, 42, 36, 30, 3, 2, 1; yani bos, evlerimiz, den, okul, a, unk, eos.</desc>
      <defs>
        <marker id="lmn11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="20" width="200" height="44" rx="6" />
      <text class="t-b" x="120" y="42">Ham metin</text>

      <rect class="n" x="20" y="82" width="200" height="44" rx="6" />
      <text class="t-sm t-b" x="120" y="97">1. Normalleştirme</text>
      <text class="t-xs t-muted" x="120" y="114">NFC + Türkçe küçük harf</text>

      <rect class="n" x="20" y="144" width="200" height="44" rx="6" />
      <text class="t-sm t-b" x="120" y="159">2. Ön bölme</text>
      <text class="t-xs t-muted" x="120" y="176">kelime ve noktalama</text>

      <rect class="n" x="20" y="206" width="200" height="44" rx="6" />
      <text class="t-sm t-b" x="120" y="221">3. BPE modeli</text>
      <text class="t-xs t-muted" x="120" y="238">öğrenilmiş birleştirmeler</text>

      <rect class="n" x="20" y="268" width="200" height="50" rx="6" />
      <text class="t-sm t-b" x="120" y="284">4. Son işlem</text>
      <text class="t-xs t-muted" x="120" y="302">kimlikler + özel token'lar</text>

      <path class="l" d="M120 64 V78" marker-end="url(#lmn11-ah)" />
      <path class="l" d="M120 126 V140" marker-end="url(#lmn11-ah)" />
      <path class="l" d="M120 188 V202" marker-end="url(#lmn11-ah)" />
      <path class="l" d="M120 250 V264" marker-end="url(#lmn11-ah)" />

      <text class="t t-mono t-start" x="245" y="42">Evlerimizden okula!</text>
      <text class="t t-mono t-start" x="245" y="104">evlerimizden okula!</text>

      <rect class="n-info" x="245" y="150" width="102.8" height="28" rx="4" />
      <text class="t-sm t-mono t-on-info" x="296.4" y="164">evlerimizden</text>
      <rect class="n-info" x="364.8" y="150" width="51" height="28" rx="4" />
      <text class="t-sm t-mono t-on-info" x="390.3" y="164">okula</text>
      <rect class="n-info" x="432.8" y="150" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono t-on-info" x="443.5" y="164">!</text>

      <rect class="n-accent" x="245" y="212" width="80.6" height="28" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="285.3" y="226">evlerimiz</text>
      <rect class="n-accent" x="330.6" y="212" width="36.2" height="28" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="348.7" y="226">den</text>
      <rect class="n-accent" x="383.8" y="212" width="43.6" height="28" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="405.6" y="226">okul</text>
      <rect class="n" x="432.4" y="212" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="443.1" y="226">a</text>
      <rect class="n" x="470.8" y="212" width="21.4" height="28" rx="4" />
      <text class="t-sm t-mono" x="481.5" y="226">!</text>

      <text class="t-sm t-mono t-start" x="245" y="284">[0, 42, 36, 30, 3, 2, 1]</text>
      <text class="t-xs t-mono t-muted t-start" x="245" y="304">&lt;bos&gt; evlerimiz den okul a &lt;unk&gt; &lt;eos&gt;</text>
    </svg>
  </DiagramFrame>
</template>
