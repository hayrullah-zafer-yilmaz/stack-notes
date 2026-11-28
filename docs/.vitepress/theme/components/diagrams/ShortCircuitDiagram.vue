<template>
  <DiagramFrame caption="Üç mantıksal operatör de önce sol işleneni değerlendirir. Sonuç soldan belli olduysa sağ işlenen hiç değerlendirilmez (kısa devre) ve sonuç a'nın kendisidir; değilse b değerlendirilir ve sonuç b olur. Sonuç her zaman true/false değil, işlenenlerden biridir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="a9-title a9-desc">
      <title id="a9-title">&amp;&amp;, || ve ?? operatörlerinde kısa devre</title>
      <desc id="a9-desc">Üç sütun vardır. Birinci sütunda a ve b için ve operatörü: a falsy ise sonuç a olur ve b çalışmaz, değilse b çalışır ve sonuç b olur. İkinci sütunda veya operatörü: a truthy ise sonuç a, değilse b. Üçüncü sütunda boş değer birleştirme operatörü: a null ya da undefined değilse sonuç a, değilse b. Her sütunun altında iki örnek vardır.</desc>
      <defs>
        <marker id="a9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="16" width="214" height="36" rx="6" />
      <text class="t-b t-mono t-on-accent" x="127" y="34">a &amp;&amp; b</text>
      <path class="l" d="M127 52 V68" marker-end="url(#a9-ah)" />
      <rect class="n" x="20" y="72" width="214" height="40" rx="6" />
      <text class="t-sm" x="127" y="92">a falsy mi?</text>
      <path class="l" d="M127 112 L70 146" marker-end="url(#a9-ah)" />
      <path class="l" d="M127 112 L184 146" marker-end="url(#a9-ah)" />
      <text class="t-xs t-muted" x="78" y="126">evet</text>
      <text class="t-xs t-muted" x="176" y="126">hayır</text>
      <rect class="n-warn" x="20" y="150" width="100" height="58" rx="6" />
      <text class="t-sm t-b t-on-warn" x="70" y="170">sonuç: a</text>
      <text class="t-xs t-on-warn" x="70" y="190">b çalışmaz</text>
      <rect class="n-tip" x="134" y="150" width="100" height="58" rx="6" />
      <text class="t-sm t-b t-on-tip" x="184" y="170">sonuç: b</text>
      <text class="t-xs t-on-tip" x="184" y="190">b çalışır</text>
      <rect class="n-plain" x="20" y="226" width="214" height="48" rx="6" />
      <text class="t-xs t-mono" x="127" y="242">0 &amp;&amp; f()  → 0</text>
      <text class="t-xs t-mono" x="127" y="260">1 &amp;&amp; 'x'  → 'x'</text>

      <rect class="n-accent" x="253" y="16" width="214" height="36" rx="6" />
      <text class="t-b t-mono t-on-accent" x="360" y="34">a || b</text>
      <path class="l" d="M360 52 V68" marker-end="url(#a9-ah)" />
      <rect class="n" x="253" y="72" width="214" height="40" rx="6" />
      <text class="t-sm" x="360" y="92">a truthy mi?</text>
      <path class="l" d="M360 112 L303 146" marker-end="url(#a9-ah)" />
      <path class="l" d="M360 112 L417 146" marker-end="url(#a9-ah)" />
      <text class="t-xs t-muted" x="311" y="126">evet</text>
      <text class="t-xs t-muted" x="409" y="126">hayır</text>
      <rect class="n-warn" x="253" y="150" width="100" height="58" rx="6" />
      <text class="t-sm t-b t-on-warn" x="303" y="170">sonuç: a</text>
      <text class="t-xs t-on-warn" x="303" y="190">b çalışmaz</text>
      <rect class="n-tip" x="367" y="150" width="100" height="58" rx="6" />
      <text class="t-sm t-b t-on-tip" x="417" y="170">sonuç: b</text>
      <text class="t-xs t-on-tip" x="417" y="190">b çalışır</text>
      <rect class="n-plain" x="253" y="226" width="214" height="48" rx="6" />
      <text class="t-xs t-mono" x="360" y="242">'Ada' || 'misafir'  → 'Ada'</text>
      <text class="t-xs t-mono" x="360" y="260">'' || 'misafir'  → 'misafir'</text>

      <rect class="n-accent" x="486" y="16" width="214" height="36" rx="6" />
      <text class="t-b t-mono t-on-accent" x="593" y="34">a ?? b</text>
      <path class="l" d="M593 52 V68" marker-end="url(#a9-ah)" />
      <rect class="n" x="486" y="72" width="214" height="40" rx="6" />
      <text class="t-sm" x="593" y="92">a null/undefined değil mi?</text>
      <path class="l" d="M593 112 L536 146" marker-end="url(#a9-ah)" />
      <path class="l" d="M593 112 L650 146" marker-end="url(#a9-ah)" />
      <text class="t-xs t-muted" x="544" y="126">evet</text>
      <text class="t-xs t-muted" x="642" y="126">hayır</text>
      <rect class="n-warn" x="486" y="150" width="100" height="58" rx="6" />
      <text class="t-sm t-b t-on-warn" x="536" y="170">sonuç: a</text>
      <text class="t-xs t-on-warn" x="536" y="190">b çalışmaz</text>
      <rect class="n-tip" x="600" y="150" width="100" height="58" rx="6" />
      <text class="t-sm t-b t-on-tip" x="650" y="170">sonuç: b</text>
      <text class="t-xs t-on-tip" x="650" y="190">b çalışır</text>
      <rect class="n-plain" x="486" y="226" width="214" height="48" rx="6" />
      <text class="t-xs t-mono" x="593" y="242">0 ?? 5  → 0</text>
      <text class="t-xs t-mono" x="593" y="260">null ?? 5  → 5</text>
    </svg>
  </DiagramFrame>
</template>
