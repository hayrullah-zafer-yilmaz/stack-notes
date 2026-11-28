<template>
  <DiagramFrame caption="İkili nicemleme her sayıdan yalnızca işaretini saklar: 0'dan büyükse 1, değilse 0. Sekiz float32 sayı (32 bayt) sekiz bite, yani tek bir bayta iner. İki kod arasındaki Hamming uzaklığı, kodları XOR işleminden geçirip sonuçtaki 1'leri saymakla bulunur: burada iki bit farklı, uzaklık 2.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="vcd11-title vcd11-desc">
      <title id="vcd11-title">İkili nicemleme ve Hamming uzaklığı</title>
      <desc id="vcd11-desc">Üstte sekiz ondalıklı sayı: 0,12, eksi 0,53, 0,88, 0,07, eksi 0,31, 0,45, eksi 0,97 ve 0,26. Her birinin altında işaretine göre bir bit: 1 0 1 1 0 1 0 1. Altta iki kod, A eşittir 10110101 ve B eşittir 10011101, ve bunların XOR sonucu 00101000. Sonuçta iki tane 1 var; Hamming uzaklığı 2.</desc>
      <defs>
        <marker id="vcd11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-end" x="90" y="48">float32</text>
      <text class="t-xs t-b t-end" x="90" y="98">bit</text>
      <text class="t-xs t-muted" x="360" y="20">x &gt; 0 ise 1, değilse 0</text>
      <rect class="n" x="100" y="34" width="58" height="28" rx="4" />
      <text class="t-xs t-mono" x="129" y="48">0,12</text>
      <rect class="n" x="166" y="34" width="58" height="28" rx="4" />
      <text class="t-xs t-mono" x="195" y="48">−0,53</text>
      <rect class="n" x="232" y="34" width="58" height="28" rx="4" />
      <text class="t-xs t-mono" x="261" y="48">0,88</text>
      <rect class="n" x="298" y="34" width="58" height="28" rx="4" />
      <text class="t-xs t-mono" x="327" y="48">0,07</text>
      <rect class="n" x="364" y="34" width="58" height="28" rx="4" />
      <text class="t-xs t-mono" x="393" y="48">−0,31</text>
      <rect class="n" x="430" y="34" width="58" height="28" rx="4" />
      <text class="t-xs t-mono" x="459" y="48">0,45</text>
      <rect class="n" x="496" y="34" width="58" height="28" rx="4" />
      <text class="t-xs t-mono" x="525" y="48">−0,97</text>
      <rect class="n" x="562" y="34" width="58" height="28" rx="4" />
      <text class="t-xs t-mono" x="591" y="48">0,26</text>
      <path class="l l-thin" d="M129 62 V80" marker-end="url(#vcd11-ah)" />
      <rect class="n-accent" x="100" y="84" width="58" height="28" rx="4" />
      <text class="t-sm t-mono t-b t-on-accent" x="129" y="98">1</text>
      <path class="l l-thin" d="M195 62 V80" marker-end="url(#vcd11-ah)" />
      <rect class="n-plain" x="166" y="84" width="58" height="28" rx="4" />
      <text class="t-sm t-mono t-b" x="195" y="98">0</text>
      <path class="l l-thin" d="M261 62 V80" marker-end="url(#vcd11-ah)" />
      <rect class="n-accent" x="232" y="84" width="58" height="28" rx="4" />
      <text class="t-sm t-mono t-b t-on-accent" x="261" y="98">1</text>
      <path class="l l-thin" d="M327 62 V80" marker-end="url(#vcd11-ah)" />
      <rect class="n-accent" x="298" y="84" width="58" height="28" rx="4" />
      <text class="t-sm t-mono t-b t-on-accent" x="327" y="98">1</text>
      <path class="l l-thin" d="M393 62 V80" marker-end="url(#vcd11-ah)" />
      <rect class="n-plain" x="364" y="84" width="58" height="28" rx="4" />
      <text class="t-sm t-mono t-b" x="393" y="98">0</text>
      <path class="l l-thin" d="M459 62 V80" marker-end="url(#vcd11-ah)" />
      <rect class="n-accent" x="430" y="84" width="58" height="28" rx="4" />
      <text class="t-sm t-mono t-b t-on-accent" x="459" y="98">1</text>
      <path class="l l-thin" d="M525 62 V80" marker-end="url(#vcd11-ah)" />
      <rect class="n-plain" x="496" y="84" width="58" height="28" rx="4" />
      <text class="t-sm t-mono t-b" x="525" y="98">0</text>
      <path class="l l-thin" d="M591 62 V80" marker-end="url(#vcd11-ah)" />
      <rect class="n-accent" x="562" y="84" width="58" height="28" rx="4" />
      <text class="t-sm t-mono t-b t-on-accent" x="591" y="98">1</text>
      <text class="t-xs t-b t-end" x="90" y="182">A</text>
      <rect class="n" x="100" y="170" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="129" y="182">1</text>
      <rect class="n" x="166" y="170" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="195" y="182">0</text>
      <rect class="n" x="232" y="170" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="261" y="182">1</text>
      <rect class="n" x="298" y="170" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="327" y="182">1</text>
      <rect class="n" x="364" y="170" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="393" y="182">0</text>
      <rect class="n" x="430" y="170" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="459" y="182">1</text>
      <rect class="n" x="496" y="170" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="525" y="182">0</text>
      <rect class="n" x="562" y="170" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="591" y="182">1</text>
      <text class="t-xs t-b t-end" x="90" y="214">B</text>
      <rect class="n" x="100" y="202" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="129" y="214">1</text>
      <rect class="n" x="166" y="202" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="195" y="214">0</text>
      <rect class="n" x="232" y="202" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="261" y="214">0</text>
      <rect class="n" x="298" y="202" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="327" y="214">1</text>
      <rect class="n" x="364" y="202" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="393" y="214">1</text>
      <rect class="n" x="430" y="202" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="459" y="214">1</text>
      <rect class="n" x="496" y="202" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="525" y="214">0</text>
      <rect class="n" x="562" y="202" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="591" y="214">1</text>
      <text class="t-xs t-b t-end" x="90" y="256">A XOR B</text>
      <rect class="n" x="100" y="244" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="129" y="256">0</text>
      <rect class="n" x="166" y="244" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="195" y="256">0</text>
      <rect class="n-warn" x="232" y="244" width="58" height="24" rx="4" />
      <text class="t-sm t-mono t-b t-on-warn" x="261" y="256">1</text>
      <rect class="n" x="298" y="244" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="327" y="256">0</text>
      <rect class="n-warn" x="364" y="244" width="58" height="24" rx="4" />
      <text class="t-sm t-mono t-b t-on-warn" x="393" y="256">1</text>
      <rect class="n" x="430" y="244" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="459" y="256">0</text>
      <rect class="n" x="496" y="244" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="525" y="256">0</text>
      <rect class="n" x="562" y="244" width="58" height="24" rx="4" />
      <text class="t-sm t-mono" x="591" y="256">0</text>
      <text class="t-xs t-muted t-start" x="636" y="48">32 bayt</text>
      <text class="t-xs t-accent t-b t-start" x="636" y="98">1 bayt</text>

      <path class="l l-thin l-dash" d="M30 140 H690" />
      <text class="t-xs t-b t-start" x="100" y="156">İki kod arasındaki Hamming uzaklığı</text>
      <path class="l l-thin" d="M100 238 H624" />

      <text class="t-sm t-b t-warn t-start" x="636" y="256">2</text>
      <text class="t-xs t-muted t-start" x="636" y="226">bit_count()</text>
    </svg>
  </DiagramFrame>
</template>
