<template>
  <DiagramFrame caption="Sözcük çözümleyici (lexer) karakterleri soldan sağa okur ve anlamlı en küçük birimlere, token'lara ayırır. Boşluklar (␣) token değildir; yalnızca token'ları birbirinden ayırır ve atılır. Ayrıştırıcıya ulaşan, alttaki yedi token'lık dizidir.">
    <svg viewBox="0 0 720 222" role="img" aria-labelledby="a2-title a2-desc">
      <title id="a2-title">Bir satırın token'lara ayrılması</title>
      <desc id="a2-desc">Üstte "const toplam = fiyat * 2;" satırı karakter karakter kutulara bölünmüştür; boşluk karakterleri kesik çizgili kutulardadır. Her karakter grubu bir çizgiyle alttaki token kutusuna bağlanır: const anahtar sözcük, toplam tanımlayıcı, eşittir noktalama, fiyat tanımlayıcı, yıldız noktalama, 2 sayısal değişmez, noktalı virgül noktalama.</desc>

      <text class="t-sm t-muted t-start" x="35" y="12">Kaynak metin: 25 karakter</text>
      <rect class="n-plain" x="35" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="47" y="43">c</text>
      <rect class="n-plain" x="61" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="73" y="43">o</text>
      <rect class="n-plain" x="87" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="99" y="43">n</text>
      <rect class="n-plain" x="113" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="125" y="43">s</text>
      <rect class="n-plain" x="139" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="151" y="43">t</text>
      <rect class="n-ghost" x="165" y="28" width="24" height="30" rx="3" />
      <text class="t-sm t-muted" x="177" y="43">␣</text>
      <rect class="n-plain" x="191" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="203" y="43">t</text>
      <rect class="n-plain" x="217" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="229" y="43">o</text>
      <rect class="n-plain" x="243" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="255" y="43">p</text>
      <rect class="n-plain" x="269" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="281" y="43">l</text>
      <rect class="n-plain" x="295" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="307" y="43">a</text>
      <rect class="n-plain" x="321" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="333" y="43">m</text>
      <rect class="n-ghost" x="347" y="28" width="24" height="30" rx="3" />
      <text class="t-sm t-muted" x="359" y="43">␣</text>
      <rect class="n-plain" x="373" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="385" y="43">=</text>
      <rect class="n-ghost" x="399" y="28" width="24" height="30" rx="3" />
      <text class="t-sm t-muted" x="411" y="43">␣</text>
      <rect class="n-plain" x="425" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="437" y="43">f</text>
      <rect class="n-plain" x="451" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="463" y="43">i</text>
      <rect class="n-plain" x="477" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="489" y="43">y</text>
      <rect class="n-plain" x="503" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="515" y="43">a</text>
      <rect class="n-plain" x="529" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="541" y="43">t</text>
      <rect class="n-ghost" x="555" y="28" width="24" height="30" rx="3" />
      <text class="t-sm t-muted" x="567" y="43">␣</text>
      <rect class="n-plain" x="581" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="593" y="43">*</text>
      <rect class="n-ghost" x="607" y="28" width="24" height="30" rx="3" />
      <text class="t-sm t-muted" x="619" y="43">␣</text>
      <rect class="n-plain" x="633" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="645" y="43">2</text>
      <rect class="n-plain" x="659" y="28" width="24" height="30" rx="3" />
      <text class="t-mono" x="671" y="43">;</text>

      <path class="l l-thin" d="M37 62 V66 H161 V62" />
      <path class="l l-thin" d="M99 66 L54 110" />
      <rect class="n-accent" x="7" y="112" width="94" height="40" rx="6" />
      <text class="t-mono t-b t-on-accent" x="54" y="132">const</text>
      <text class="t-sm" x="54" y="170">anahtar sözcük</text>
      <text class="t-xs t-muted" x="54" y="186">keyword</text>
      <path class="l l-thin" d="M193 62 V66 H343 V62" />
      <path class="l l-thin" d="M268 66 L156 110" />
      <rect class="n-info" x="109" y="112" width="94" height="40" rx="6" />
      <text class="t-mono t-b t-on-info" x="156" y="132">toplam</text>
      <text class="t-sm" x="156" y="170">tanımlayıcı</text>
      <text class="t-xs t-muted" x="156" y="186">identifier</text>
      <path class="l l-thin" d="M375 62 V66 H395 V62" />
      <path class="l l-thin" d="M385 66 L258 110" />
      <rect class="n" x="211" y="112" width="94" height="40" rx="6" />
      <text class="t-mono t-b" x="258" y="132">=</text>
      <text class="t-sm" x="258" y="170">noktalama</text>
      <text class="t-xs t-muted" x="258" y="186">punctuator</text>
      <path class="l l-thin" d="M427 62 V66 H551 V62" />
      <path class="l l-thin" d="M489 66 L360 110" />
      <rect class="n-info" x="313" y="112" width="94" height="40" rx="6" />
      <text class="t-mono t-b t-on-info" x="360" y="132">fiyat</text>
      <text class="t-sm" x="360" y="170">tanımlayıcı</text>
      <text class="t-xs t-muted" x="360" y="186">identifier</text>
      <path class="l l-thin" d="M583 62 V66 H603 V62" />
      <path class="l l-thin" d="M593 66 L462 110" />
      <rect class="n" x="415" y="112" width="94" height="40" rx="6" />
      <text class="t-mono t-b" x="462" y="132">*</text>
      <text class="t-sm" x="462" y="170">noktalama</text>
      <text class="t-xs t-muted" x="462" y="186">punctuator</text>
      <path class="l l-thin" d="M635 62 V66 H655 V62" />
      <path class="l l-thin" d="M645 66 L564 110" />
      <rect class="n-tip" x="517" y="112" width="94" height="40" rx="6" />
      <text class="t-mono t-b t-on-tip" x="564" y="132">2</text>
      <text class="t-sm" x="564" y="170">sayısal değişmez</text>
      <text class="t-xs t-muted" x="564" y="186">numeric literal</text>
      <path class="l l-thin" d="M661 62 V66 H681 V62" />
      <path class="l l-thin" d="M671 66 L666 110" />
      <rect class="n" x="619" y="112" width="94" height="40" rx="6" />
      <text class="t-mono t-b" x="666" y="132">;</text>
      <text class="t-sm" x="666" y="170">noktalama</text>
      <text class="t-xs t-muted" x="666" y="186">punctuator</text>

      <text class="t-xs t-muted" x="360" y="210">␣ boşluk karakteri: token değildir, atılır</text>
    </svg>
  </DiagramFrame>
</template>
