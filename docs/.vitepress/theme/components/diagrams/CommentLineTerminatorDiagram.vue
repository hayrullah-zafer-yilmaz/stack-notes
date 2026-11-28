<template>
  <DiagramFrame caption="Satır sonu içermeyen bir çok satırlı yorum boşluk gibi atılır ve return x olduğu gibi kalır. Yorumun içinde satır kırılıyorsa, yorumun tamamı bir satır sonu sayılır; return ile değer arasına satır sonu giremeyeceği için ASI return; ekler ve fonksiyon undefined döndürür.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="c8-title c8-desc">
      <title id="c8-title">Satır sonu içeren yorum bir satır sonu sayılır</title>
      <desc id="c8-desc">İki panel yan yana durur. Solda "return /* açıklama */ x" kodu lexer'dan return ve x token'ları olarak çıkar; sonuç x'in değerinin dönmesidir. Sağda yorum iki satıra yayılır: "return /* açıklama" ve "*/ x". Lexer return, satır sonu ve x üretir; ASI return'den sonra noktalı virgül ekler ve fonksiyon undefined döndürür.</desc>
      <defs>
        <marker id="c8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="16" width="330" height="250" rx="8" />
      <text class="t-b" x="185" y="36">Satır sonu yok: boşluk gibi</text>
      <rect class="n-plain" x="40" y="52" width="290" height="56" rx="4" />
      <text class="t-mono" x="185" y="80">return /* açıklama */ x</text>
      <path class="l" d="M185 108 V132" marker-end="url(#c8-ah)" />
      <text class="t-xs t-muted t-start" x="193" y="120">lexer</text>
      <rect class="n" x="120" y="136" width="70" height="30" rx="4" />
      <text class="t-mono" x="155" y="151">return</text>
      <rect class="n" x="200" y="136" width="40" height="30" rx="4" />
      <text class="t-mono" x="220" y="151">x</text>
      <path class="l" d="M185 166 V190" marker-end="url(#c8-ah)" />
      <rect class="n-tip" x="40" y="194" width="290" height="52" rx="4" />
      <text class="t-sm t-on-tip" x="185" y="212">Yorum boşluk gibi atıldı:</text>
      <text class="t-sm t-b t-on-tip" x="185" y="230">return x → x'in değeri döner</text>

      <rect class="n-ghost" x="370" y="16" width="330" height="250" rx="8" />
      <text class="t-b" x="535" y="36">Satır sonu var: satır sonu gibi</text>
      <rect class="n-plain" x="390" y="52" width="290" height="56" rx="4" />
      <text class="t-mono" x="535" y="72">return /* açıklama</text>
      <text class="t-mono" x="535" y="92">*/ x</text>
      <path class="l" d="M535 108 V132" marker-end="url(#c8-ah)" />
      <text class="t-xs t-muted t-start" x="543" y="120">lexer</text>
      <rect class="n" x="420" y="136" width="70" height="30" rx="4" />
      <text class="t-mono" x="455" y="151">return</text>
      <rect class="n-warn" x="498" y="136" width="90" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="543" y="151">satır sonu</text>
      <rect class="n" x="596" y="136" width="40" height="30" rx="4" />
      <text class="t-mono" x="616" y="151">x</text>
      <path class="l" d="M535 166 V190" marker-end="url(#c8-ah)" />
      <rect class="n-danger" x="390" y="194" width="290" height="52" rx="4" />
      <text class="t-sm t-on-danger" x="535" y="212">Yorum satır sonu sayıldı, ASI devrede:</text>
      <text class="t-sm t-b t-on-danger" x="535" y="230">return; → undefined döner</text>
    </svg>
  </DiagramFrame>
</template>
