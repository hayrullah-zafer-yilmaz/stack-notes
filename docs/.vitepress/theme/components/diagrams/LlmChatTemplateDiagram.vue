<template>
  <DiagramFrame caption="Uygulama, konuşmayı rol ve içerikten oluşan bir mesaj listesi olarak tutar. Sohbet şablonu bu listeyi modelin eğitimde gördüğü özel token'larla tek bir metne çevirir. Metnin sonuna eklenen asistan başlığı, modele sıranın kendisinde olduğunu söyler. Örnekteki biçim ChatML'dir; başka model aileleri başka token'lar kullanır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lma8-title lma8-desc">
      <title id="lma8-title">Mesaj listesinden sohbet şablonuyla model girdisine</title>
      <desc id="lma8-desc">Solda dört mesaj kutusu: system, user, assistant, user. Ortada sohbet şablonu kutusu. Sağda ChatML biçiminde, im_start ve im_end token'larıyla çevrili tek bir metin; en altta modelin cevabı yazacağı yeri gösteren açık asistan başlığı.</desc>
      <defs>
        <marker id="lma8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lma8-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="120" y="22">mesaj listesi</text>
      <rect class="n-accent" x="20" y="36" width="200" height="44" rx="6" />
      <text class="t-xs t-b t-on-accent t-start" x="32" y="50">system</text>
      <text class="t-xs t-on-accent t-start" x="32" y="67">Kısa ve nazik cevap ver.</text>
      <rect class="n-info" x="20" y="88" width="200" height="44" rx="6" />
      <text class="t-xs t-b t-on-info t-start" x="32" y="102">user</text>
      <text class="t-xs t-on-info t-start" x="32" y="119">Fotosentez nedir?</text>
      <rect class="n" x="20" y="140" width="200" height="44" rx="6" />
      <text class="t-xs t-b t-start" x="32" y="154">assistant</text>
      <text class="t-xs t-start" x="32" y="171">Işıkla besin üretmesi.</text>
      <rect class="n-info" x="20" y="192" width="200" height="44" rx="6" />
      <text class="t-xs t-b t-on-info t-start" x="32" y="206">user</text>
      <text class="t-xs t-on-info t-start" x="32" y="223">Daha basit anlatır mısın?</text>

      <path class="l" d="M220 136 H246" marker-end="url(#lma8-ah)" />
      <rect class="n-strong" x="250" y="106" width="110" height="60" rx="6" />
      <text class="t-sm t-b" x="305" y="126">Sohbet</text>
      <text class="t-sm t-b" x="305" y="146">şablonu</text>
      <path class="l" d="M360 136 H386" marker-end="url(#lma8-ah)" />

      <text class="t-xs t-muted" x="545" y="22">modelin gördüğü tek metin</text>
      <rect class="n-plain" x="390" y="36" width="310" height="200" rx="6" />
      <text class="t-xs t-mono t-start" x="402" y="54"><tspan class="t-accent">&lt;|im_start|&gt;</tspan>system</text>
      <text class="t-xs t-mono t-start" x="402" y="72">Kısa ve nazik cevap ver.<tspan class="t-accent">&lt;|im_end|&gt;</tspan></text>
      <text class="t-xs t-mono t-start" x="402" y="92"><tspan class="t-accent">&lt;|im_start|&gt;</tspan>user</text>
      <text class="t-xs t-mono t-start" x="402" y="110">Fotosentez nedir?<tspan class="t-accent">&lt;|im_end|&gt;</tspan></text>
      <text class="t-xs t-mono t-start" x="402" y="130"><tspan class="t-accent">&lt;|im_start|&gt;</tspan>assistant</text>
      <text class="t-xs t-mono t-start" x="402" y="148">Işıkla besin üretmesi.<tspan class="t-accent">&lt;|im_end|&gt;</tspan></text>
      <text class="t-xs t-mono t-start" x="402" y="168"><tspan class="t-accent">&lt;|im_start|&gt;</tspan>user</text>
      <text class="t-xs t-mono t-start" x="402" y="186">Daha basit anlatır mısın?<tspan class="t-accent">&lt;|im_end|&gt;</tspan></text>
      <rect class="n-tip" x="398" y="198" width="294" height="28" rx="4" />
      <text class="t-xs t-mono t-start t-on-tip" x="406" y="212">&lt;|im_start|&gt;assistant</text>

      <path class="l-accent" d="M545 236 V262" marker-end="url(#lma8-ah-accent)" />
      <text class="t-xs t-accent" x="545" y="280">model cevabı buradan yazar, &lt;|im_end|&gt; ile bitirir</text>
    </svg>
  </DiagramFrame>
</template>
