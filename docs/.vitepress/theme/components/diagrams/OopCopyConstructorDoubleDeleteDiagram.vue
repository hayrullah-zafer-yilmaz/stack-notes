<template>
  <DiagramFrame caption="Solda derleyicinin örtük kopyalama yapıcısı: Yalnızca veri_ işaretçisi kopyalandı, iki Tampon nesnesi aynı diziyi gösteriyor ve iki yıkıcı aynı adresi siliyor. Sağda üç kuralına uyan ya da std::vector kullanan sınıf: Kopya kendi dizisini alıyor, her yıkıcı yalnızca kendi dizisini siliyor.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="c505a-title c505a-desc">
      <title id="c505a-title">Ham işaretçinin kopyası ve iki kez silme</title>
      <desc id="c505a-desc">Sol panelde a ve b adlı iki Tampon nesnesinin veri_ alanları aynı int dizisini gösteriyor; altta önce b'nin, sonra a'nın yıkıcısının aynı diziyi sildiği ve bunun iki kez silme olduğu yazıyor. Sağ panelde a ve b'nin veri_ alanları iki ayrı diziyi gösteriyor; b'nin dizisinin ilk elemanı 42, a'nınki 0.</desc>
      <defs>
        <marker id="c505a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c505a-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="185" y="22">Örtük kopyalama yapıcısı</text>

      <rect class="n-strong" x="30" y="40" width="120" height="60" rx="8" />
      <text class="t-xs t-b" x="90" y="56">a (Tampon)</text>
      <rect class="n-plain" x="42" y="68" width="96" height="22" rx="4" />
      <text class="t-xs t-mono t-start" x="52" y="79">veri_</text>
      <circle class="dot" cx="126" cy="79" r="3" />

      <rect class="n-tip" x="30" y="116" width="120" height="60" rx="8" />
      <text class="t-xs t-b t-on-tip" x="90" y="132">b (Tampon)</text>
      <rect class="n-plain" x="42" y="144" width="96" height="22" rx="4" />
      <text class="t-xs t-mono t-start" x="52" y="155">veri_</text>
      <circle class="dot" cx="126" cy="155" r="3" />

      <rect class="n-warn" x="210" y="80" width="130" height="56" rx="8" />
      <text class="t-xs t-b t-on-warn" x="275" y="98">int[4] dizisi</text>
      <text class="t-xs t-mono t-on-warn" x="275" y="118">42 · 0 · 0 · 0</text>

      <path class="l-warn" d="M126 79 L207 98" marker-end="url(#c505a-ahw)" />
      <path class="l-warn" d="M126 155 L207 120" marker-end="url(#c505a-ahw)" />

      <rect class="n-plain" x="30" y="196" width="310" height="26" rx="6" />
      <text class="t-xs t-start" x="42" y="209">1) b'nin yıkıcısı: dizi silinir</text>
      <rect class="n-danger" x="30" y="228" width="310" height="26" rx="6" />
      <text class="t-xs t-start t-on-danger" x="42" y="241">2) a'nın yıkıcısı: aynı dizi yine silinir</text>

      <text class="t-sm t-b" x="535" y="22">Üç kuralı ya da std::vector</text>

      <rect class="n-strong" x="380" y="40" width="120" height="60" rx="8" />
      <text class="t-xs t-b" x="440" y="56">a (Tampon)</text>
      <rect class="n-plain" x="392" y="68" width="96" height="22" rx="4" />
      <text class="t-xs t-mono t-start" x="402" y="79">veri_</text>
      <circle class="dot" cx="476" cy="79" r="3" />

      <rect class="n-tip" x="380" y="116" width="120" height="60" rx="8" />
      <text class="t-xs t-b t-on-tip" x="440" y="132">b (Tampon)</text>
      <rect class="n-plain" x="392" y="144" width="96" height="22" rx="4" />
      <text class="t-xs t-mono t-start" x="402" y="155">veri_</text>
      <circle class="dot" cx="476" cy="155" r="3" />

      <rect class="n-info" x="560" y="46" width="130" height="50" rx="8" />
      <text class="t-xs t-b t-on-info" x="625" y="63">a'nın dizisi</text>
      <text class="t-xs t-mono t-on-info" x="625" y="81">0 · 0 · 0 · 0</text>

      <rect class="n-tip" x="560" y="122" width="130" height="50" rx="8" />
      <text class="t-xs t-b t-on-tip" x="625" y="139">b'nin dizisi</text>
      <text class="t-xs t-mono t-on-tip" x="625" y="157">42 · 0 · 0 · 0</text>

      <path class="l" d="M476 79 L557 72" marker-end="url(#c505a-ah)" />
      <path class="l" d="M476 155 L557 148" marker-end="url(#c505a-ah)" />

      <rect class="n-plain" x="380" y="196" width="310" height="58" rx="6" />
      <text class="t-xs" x="535" y="214">Her yıkıcı yalnızca kendi dizisini siler.</text>
      <text class="t-xs" x="535" y="236">b[0] = 42 yalnızca b'nin dizisini değiştirir.</text>

      <text class="t-xs t-muted" x="360" y="276">Solda adres kopyalandı, dizi paylaşılıyor · Sağda dizinin kendisi kopyalandı</text>
    </svg>
  </DiagramFrame>
</template>
