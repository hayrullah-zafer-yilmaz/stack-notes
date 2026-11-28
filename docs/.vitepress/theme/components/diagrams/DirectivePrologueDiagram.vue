<template>
  <DiagramFrame caption="Yönerge önsözü (yeşil), betiğin ya da fonksiyon gövdesinin başındaki ardışık metin deyimleridir. Yorumlar önsözü bozmaz. Metin olmayan ilk deyim önsözü bitirir; ondan sonra yazılan 'use strict' sıradan, etkisiz bir metin değeridir (turuncu). Her fonksiyon gövdesinin kendi önsözü vardır.">
    <svg viewBox="0 0 720 370" role="img" aria-labelledby="f4-title f4-desc">
      <title id="f4-title">Yönerge önsözünün sınırları</title>
      <desc id="f4-desc">Dokuz satırlık bir kod örneği. Birinci satır bir yorumdur ve önsözü bozmaz. İkinci satırdaki 'use client' ve üçüncü satırdaki 'use strict' önsözdedir; üçüncüsü katı modu açar. Dördüncü satırdaki const bildirimi önsözü bitirir. Beşinci satırdaki 'use strict' etkisizdir. Altıncı satırda başlayan fonksiyonun gövdesindeki yedinci satır 'use strict', fonksiyonun kendi önsözündedir ve geçerlidir.</desc>
      <defs>
        <marker id="f4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-tip" x="20" y="14" width="14" height="14" rx="3" />
      <text class="t-sm t-start" x="42" y="21">yönerge önsözü</text>
      <rect class="n-warn" x="170" y="14" width="14" height="14" rx="3" />
      <text class="t-sm t-start" x="192" y="21">önsöz dışında kalan metin</text>
      <rect class="n-plain" x="380" y="14" width="14" height="14" rx="3" />
      <text class="t-sm t-start" x="402" y="21">sıradan kod</text>

      <rect class="n" x="20" y="42" width="380" height="310" rx="8" />

      <rect class="n-plain" x="30" y="52" width="360" height="28" rx="4" />
      <text class="t-xs t-muted" x="44" y="66">1</text>
      <text class="t-sm t-mono t-start t-muted" x="60" y="66">// Lisans: MIT</text>

      <rect class="n-tip" x="30" y="84" width="360" height="28" rx="4" />
      <text class="t-xs t-on-tip" x="44" y="98">2</text>
      <text class="t-sm t-mono t-start t-on-tip" x="60" y="98">'use client'</text>

      <rect class="n-tip" x="30" y="116" width="360" height="28" rx="4" />
      <text class="t-xs t-on-tip" x="44" y="130">3</text>
      <text class="t-sm t-mono t-start t-on-tip" x="60" y="130">'use strict'</text>

      <rect class="n-plain" x="30" y="148" width="360" height="28" rx="4" />
      <text class="t-xs t-muted" x="44" y="162">4</text>
      <text class="t-sm t-mono t-start" x="60" y="162">const sayi = 1</text>

      <rect class="n-warn" x="30" y="180" width="360" height="28" rx="4" />
      <text class="t-xs t-on-warn" x="44" y="194">5</text>
      <text class="t-sm t-mono t-start t-on-warn" x="60" y="194">'use strict'</text>

      <rect class="n-plain" x="30" y="212" width="360" height="28" rx="4" />
      <text class="t-xs t-muted" x="44" y="226">6</text>
      <text class="t-sm t-mono t-start" x="60" y="226">function f() {</text>

      <rect class="n-tip" x="30" y="244" width="360" height="28" rx="4" />
      <text class="t-xs t-on-tip" x="44" y="258">7</text>
      <text class="t-sm t-mono t-start t-on-tip" x="76" y="258">'use strict'</text>

      <rect class="n-plain" x="30" y="276" width="360" height="28" rx="4" />
      <text class="t-xs t-muted" x="44" y="290">8</text>
      <text class="t-sm t-mono t-start" x="76" y="290">return this</text>

      <rect class="n-plain" x="30" y="308" width="360" height="28" rx="4" />
      <text class="t-xs t-muted" x="44" y="322">9</text>
      <text class="t-sm t-mono t-start" x="60" y="322">}</text>

      <path class="l l-thin" d="M394 66 H428" marker-end="url(#f4-ah)" />
      <text class="t-sm t-start t-muted" x="436" y="66">yorum: önsözü bozmaz</text>

      <path class="l l-thin" d="M394 98 H428" marker-end="url(#f4-ah)" />
      <text class="t-sm t-start" x="436" y="98">yönerge (motor için anlamsız)</text>

      <path class="l-tip" d="M394 130 H428" marker-end="url(#f4-ah)" />
      <text class="t-sm t-b t-start t-tip" x="436" y="130">katı mod yönergesi ✓</text>

      <path class="l l-thin" d="M394 162 H428" marker-end="url(#f4-ah)" />
      <text class="t-sm t-start" x="436" y="162">metin olmayan ilk deyim:</text>
      <text class="t-sm t-b t-start" x="436" y="178">önsöz burada biter</text>

      <path class="l-warn" d="M394 194 H428" marker-end="url(#f4-ah)" />
      <text class="t-sm t-b t-start t-warn" x="436" y="200">sıradan metin, etkisiz ✗</text>

      <path class="l-tip" d="M394 258 H428" marker-end="url(#f4-ah)" />
      <text class="t-sm t-b t-start t-tip" x="436" y="250">f'nin kendi önsözü ✓</text>
      <text class="t-xs t-start t-muted" x="436" y="268">yalnızca f ve içindekiler katı</text>
    </svg>
  </DiagramFrame>
</template>
