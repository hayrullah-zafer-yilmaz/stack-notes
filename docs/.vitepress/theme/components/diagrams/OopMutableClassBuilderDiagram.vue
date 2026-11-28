<template>
  <DiagramFrame caption="Metni değişmez string ile adım adım büyütmek, her adımda yeni bir string nesnesi üretir; eski nesneler çöpe gider. StringBuilder ise tek bir nesnedir: Append çağrıları aynı nesnenin iç tamponuna yazar ve tampon dolunca büyür. Değiştirilebilir bir nesne, çok adımlı bir işi tek nesne üzerinde yapar.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="c321a-title c321a-desc">
      <title id="c321a-title">string ile StringBuilder: yeni nesneler ve tek nesne</title>
      <desc id="c321a-desc">Üst satırda boş metinden başlayıp her += işleminde yeni bir string nesnesi oluşuyor: boş, x, xx, xxx. Alt satırda tek bir StringBuilder nesnesi var; içindeki tamponun ilk üç gözünde x yazıyor ve Append çağrısı dördüncü göze yazıyor.</desc>
      <defs>
        <marker id="c321a-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c321a-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="64">string +=</text>

      <rect class="n-warn" x="150" y="40" width="100" height="40" rx="6" />
      <text class="t-sm t-mono t-on-warn" x="200" y="65">""</text>
      <rect class="n-warn" x="290" y="40" width="100" height="40" rx="6" />
      <text class="t-sm t-mono t-on-warn" x="340" y="65">"x"</text>
      <rect class="n-warn" x="430" y="40" width="100" height="40" rx="6" />
      <text class="t-sm t-mono t-on-warn" x="480" y="65">"xx"</text>
      <rect class="n-warn" x="570" y="40" width="100" height="40" rx="6" />
      <text class="t-sm t-mono t-on-warn" x="620" y="65">"xxx"</text>

      <path class="l-warn" d="M250 60 H286" marker-end="url(#c321a-ahw)" />
      <path class="l-warn" d="M390 60 H426" marker-end="url(#c321a-ahw)" />
      <path class="l-warn" d="M530 60 H566" marker-end="url(#c321a-ahw)" />

      <text class="t-xs t-muted" x="410" y="104">her += yeni bir string nesnesi üretir; öncekiler çöp olur</text>

      <text class="t-sm t-b t-start" x="20" y="190">StringBuilder</text>

      <rect class="n-tip" x="150" y="140" width="520" height="90" rx="8" />
      <text class="t-xs t-on-tip t-start" x="166" y="160">tek nesne, iç tampon</text>

      <rect class="n-plain" x="166" y="172" width="34" height="34" rx="4" />
      <text class="t-sm t-mono" x="183" y="194">x</text>
      <rect class="n-plain" x="206" y="172" width="34" height="34" rx="4" />
      <text class="t-sm t-mono" x="223" y="194">x</text>
      <rect class="n-plain" x="246" y="172" width="34" height="34" rx="4" />
      <text class="t-sm t-mono" x="263" y="194">x</text>
      <rect class="n-ghost" x="286" y="172" width="34" height="34" rx="4" />
      <rect class="n-ghost" x="326" y="172" width="34" height="34" rx="4" />
      <rect class="n-ghost" x="366" y="172" width="34" height="34" rx="4" />
      <rect class="n-ghost" x="406" y="172" width="34" height="34" rx="4" />

      <path class="l-tip" d="M480 186 C440 150 340 150 306 168" marker-end="url(#c321a-aht)" />
      <text class="t-xs t-mono t-on-tip t-start" x="490" y="184">Append('x')</text>
      <text class="t-xs t-on-tip t-start" x="490" y="202">aynı nesneye yazar</text>
    </svg>
  </DiagramFrame>
</template>
