<template>
  <DiagramFrame caption="Bütün logitlere aynı sayı eklendiğinde noktalar sayı doğrusunda birlikte kayar, aralarındaki farklar değişmez. Softmax yalnızca bu farklara baktığı için iki satır da aynı olasılıkları verir. Bu yüzden tek bir logitin büyüklüğü tek başına bir şey söylemez. Önemli olan, öteki logitlere göre ne kadar yukarıda olduğudur.">
    <svg viewBox="0 0 720 284" role="img" aria-labelledby="lmf8-title lmf8-desc">
      <title id="lmf8-title">Logitleri kaydırmak olasılıkları değiştirmez</title>
      <desc id="lmf8-desc">İki sayı doğrusu. Üstte beş logit: kemik −1,02, su −0,22, mama 0,88, uyudu 1,6, süt 2,1. Altta aynı logitlerin 10 fazlası: 8,98'den 12,1'e. İki doğruda da süt ile uyudu arasındaki fark 0,5. Sağdaki kutu iki satırın softmax sonucunun aynı olduğunu gösterir: süt 0,489, uyudu 0,297, mama 0,144, su 0,048, kemik 0,022.</desc>
      <defs>
        <marker id="lmf8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="40">Logitler</text>
      <path class="l-axis" d="M40 90 H520" />
      <path class="l l-thin" d="M50 86 V94" />
      <text class="t-xs t-muted" x="50" y="106">−2</text>
      <path class="l l-thin" d="M142 86 V94" />
      <text class="t-xs t-muted" x="142" y="106">−1</text>
      <path class="l l-thin" d="M234 86 V94" />
      <text class="t-xs t-muted" x="234" y="106">0</text>
      <path class="l l-thin" d="M326 86 V94" />
      <text class="t-xs t-muted" x="326" y="106">1</text>
      <path class="l l-thin" d="M418 86 V94" />
      <text class="t-xs t-muted" x="418" y="106">2</text>
      <path class="l l-thin" d="M510 86 V94" />
      <text class="t-xs t-muted" x="510" y="106">3</text>
      <circle class="dot-accent" cx="427.2" cy="90" r="5" />
      <text class="t-xs t-mono t-b" x="427.2" y="60">süt</text>
      <circle class="dot-accent" cx="381.2" cy="90" r="5" />
      <text class="t-xs t-mono t-b" x="381.2" y="74">uyudu</text>
      <circle class="dot-accent" cx="315" cy="90" r="5" />
      <text class="t-xs t-mono t-b" x="315" y="60">mama</text>
      <circle class="dot-accent" cx="213.8" cy="90" r="5" />
      <text class="t-xs t-mono t-b" x="213.8" y="74">su</text>
      <circle class="dot-accent" cx="140.2" cy="90" r="5" />
      <text class="t-xs t-mono t-b" x="140.2" y="60">kemik</text>
      <path class="l-warn" d="M381.2 120 V126 H427.2 V120" />
      <text class="t-xs t-warn" x="404.2" y="138">fark 0,5</text>

      <text class="t-sm t-b t-start" x="20" y="170">Hepsine 10 eklenmiş logitler</text>
      <path class="l-axis" d="M40 220 H520" />
      <path class="l l-thin" d="M50 216 V224" />
      <text class="t-xs t-muted" x="50" y="236">8</text>
      <path class="l l-thin" d="M142 216 V224" />
      <text class="t-xs t-muted" x="142" y="236">9</text>
      <path class="l l-thin" d="M234 216 V224" />
      <text class="t-xs t-muted" x="234" y="236">10</text>
      <path class="l l-thin" d="M326 216 V224" />
      <text class="t-xs t-muted" x="326" y="236">11</text>
      <path class="l l-thin" d="M418 216 V224" />
      <text class="t-xs t-muted" x="418" y="236">12</text>
      <path class="l l-thin" d="M510 216 V224" />
      <text class="t-xs t-muted" x="510" y="236">13</text>
      <circle class="dot-accent" cx="427.2" cy="220" r="5" />
      <text class="t-xs t-mono t-b" x="427.2" y="190">süt</text>
      <circle class="dot-accent" cx="381.2" cy="220" r="5" />
      <text class="t-xs t-mono t-b" x="381.2" y="204">uyudu</text>
      <circle class="dot-accent" cx="315" cy="220" r="5" />
      <text class="t-xs t-mono t-b" x="315" y="190">mama</text>
      <circle class="dot-accent" cx="213.8" cy="220" r="5" />
      <text class="t-xs t-mono t-b" x="213.8" y="204">su</text>
      <circle class="dot-accent" cx="140.2" cy="220" r="5" />
      <text class="t-xs t-mono t-b" x="140.2" y="190">kemik</text>
      <path class="l-warn" d="M381.2 250 V256 H427.2 V250" />
      <text class="t-xs t-warn" x="404.2" y="268">fark 0,5</text>

      <rect class="n-tip" x="560" y="40" width="140" height="230" rx="6" />
      <text class="t-sm t-b t-on-tip" x="630" y="60">softmax sonucu</text>
      <text class="t-xs t-on-tip" x="630" y="78">iki satır için de</text>
      <text class="t-sm t-mono t-on-tip" x="630" y="110">süt 0,489</text>
      <text class="t-sm t-mono t-on-tip" x="630" y="136">uyudu 0,297</text>
      <text class="t-sm t-mono t-on-tip" x="630" y="162">mama 0,144</text>
      <text class="t-sm t-mono t-on-tip" x="630" y="188">su 0,048</text>
      <text class="t-sm t-mono t-on-tip" x="630" y="214">kemik 0,022</text>
      <text class="t-xs t-on-tip" x="630" y="248">aynı olasılıklar</text>
      <path class="l" d="M520 90 H556" marker-end="url(#lmf8-ah)" />
      <path class="l" d="M520 220 H556" marker-end="url(#lmf8-ah)" />
    </svg>
  </DiagramFrame>
</template>
