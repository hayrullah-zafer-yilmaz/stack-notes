<template>
  <DiagramFrame caption="İfadeler iç içe geçer: a ve b birer ifadedir, a + b onları kapsayan bir ifadedir, atama da bütün bunları kapsayan bir ifadedir. Sonuna noktalı virgül eklenen ifade, bir ifade deyimi olur. if ise içinde ifadeler ve bir deyim taşıyan, ama kendisi değer üretmeyen bir deyimdir; bu yüzden bir ifadenin içine yazılamaz.">
    <svg viewBox="0 0 720 312" role="img" aria-labelledby="a8-title a8-desc">
      <title id="a8-title">İfadeler, ifade deyimi ve deyim</title>
      <desc id="a8-desc">Üstte "toplam = a + b;" satırının altında iç içe dört ayraç vardır: a ve b ifade, a + b ifade, toplam = a + b atama ifadesi, noktalı virgülle birlikte bütün satır ifade deyimi. Altta "if (a > b) enBuyuk = a;" satırının altında üç düzey ayraç vardır: a > b ve enBuyuk = a ifade, enBuyuk = a; ifade deyimi, bütün satır ise değer üretmeyen bir if deyimidir.</desc>

      <text class="t-sm t-b t-start" x="20" y="20">Örnek 1: ifade deyimi</text>
      <text class="t-mono t-b" x="120" y="52">toplam</text>
      <text class="t-mono t-b" x="170" y="52">=</text>
      <text class="t-mono t-b" x="200" y="52">a</text>
      <text class="t-mono t-b" x="230" y="52">+</text>
      <text class="t-mono t-b" x="260" y="52">b</text>
      <text class="t-mono t-b" x="285" y="52">;</text>

      <path class="l" d="M192 66 V72 H208 V66" />
      <path class="l" d="M252 66 V72 H268 V66" />
      <path class="l l-thin l-dash" d="M272 72 H342" />
      <text class="t-sm t-start" x="350" y="72">a, b  →  ifade (ad)</text>

      <path class="l" d="M192 86 V92 H268 V86" />
      <path class="l l-thin l-dash" d="M272 92 H342" />
      <text class="t-sm t-start" x="350" y="92">a + b  →  ifade (toplama)</text>

      <path class="l" d="M92 106 V112 H268 V106" />
      <path class="l l-thin l-dash" d="M272 112 H342" />
      <text class="t-sm t-start" x="350" y="112">toplam = a + b  →  ifade (atama)</text>

      <path class="l-accent" d="M92 126 V132 H294 V126" />
      <path class="l-accent l-thin l-dash" d="M298 132 H342" />
      <text class="t-sm t-b t-accent t-start" x="350" y="132">toplam = a + b;  →  ifade deyimi</text>

      <text class="t-sm t-b t-start" x="20" y="172">Örnek 2: if deyimi</text>
      <text class="t-mono t-b" x="80" y="202">if</text>
      <text class="t-mono t-b" x="102" y="202">(</text>
      <text class="t-mono t-b" x="118" y="202">a</text>
      <text class="t-mono t-b" x="138" y="202">&gt;</text>
      <text class="t-mono t-b" x="158" y="202">b</text>
      <text class="t-mono t-b" x="176" y="202">)</text>
      <text class="t-mono t-b" x="224" y="202">enBuyuk</text>
      <text class="t-mono t-b" x="272" y="202">=</text>
      <text class="t-mono t-b" x="292" y="202">a</text>
      <text class="t-mono t-b" x="310" y="202">;</text>

      <path class="l" d="M112 216 V222 H164 V216" />
      <path class="l" d="M193 216 V222 H298 V216" />
      <path class="l l-thin l-dash" d="M302 222 H342" />
      <text class="t-sm t-start" x="350" y="222">a &gt; b, enBuyuk = a  →  ifade</text>

      <path class="l-accent" d="M193 236 V242 H316 V236" />
      <path class="l-accent l-thin l-dash" d="M320 242 H342" />
      <text class="t-sm t-b t-accent t-start" x="350" y="242">enBuyuk = a;  →  ifade deyimi (gövde)</text>

      <path class="l-warn" d="M70 256 V262 H320 V256" />
      <path class="l-warn l-thin l-dash" d="M324 262 H342" />
      <text class="t-sm t-b t-warn t-start" x="350" y="262">if (…) …;  →  deyim, değer üretmez</text>

      <text class="t-xs t-muted" x="360" y="296">İfade, deyimin içine girebilir; deyim, ifadenin içine giremez.</text>
    </svg>
  </DiagramFrame>
</template>
