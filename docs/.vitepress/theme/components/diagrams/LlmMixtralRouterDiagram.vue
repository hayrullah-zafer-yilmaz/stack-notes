<template>
  <DiagramFrame caption="Mixtral'ın bir katmanındaki uzman karışımı bloğu. Yönlendirici, token vektörüne bakarak 8 uzmanın her biri için bir puan (logit) üretir. En yüksek iki puan seçilir, bu ikisine softmax uygulanarak ağırlık bulunur ve yalnızca bu iki uzman çalışır. Çıktı, iki uzmanın çıktılarının ağırlıklı toplamıdır. Diğer altı uzman bu token için hiç hesaplanmaz.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="lmk5-title lmk5-desc">
      <title id="lmk5-title">Mixtral'da top-2 yönlendirme</title>
      <desc id="lmk5-desc">Solda token vektörü, ortada yönlendirici kutusu. Yönlendiriciden sekiz uzman kutusuna oklar gider; Uzman 2 ve Uzman 4 vurgulanmıştır, ağırlıkları 0,613 ve 0,387'dir. Diğer altı uzmana giden çizgiler kesiklidir. İki seçili uzmanın çıktısı bir toplama düğümünde birleşir ve sağdaki çıktı kutusuna gider.</desc>
      <defs>
        <marker id="lmk5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmk5-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="16" y="134" width="116" height="52" rx="6" />
      <text class="t-b" x="74" y="152">Token</text>
      <text class="t-xs t-muted" x="74" y="171">4.096 boyutlu x</text>

      <path class="l" d="M132 160 H160" marker-end="url(#lmk5-ah)" />

      <rect class="n-info" x="164" y="124" width="140" height="72" rx="6" />
      <text class="t-b t-on-info" x="234" y="144">Yönlendirici</text>
      <text class="t-xs t-on-info" x="234" y="163">8 logit üretir</text>
      <text class="t-xs t-on-info" x="234" y="180">en iyi 2'yi seçer</text>

      <path class="l l-thin l-dash" d="M304 160 L376 34" />
      <path class="l l-thin l-dash" d="M304 160 L376 70" />
      <path class="l-accent" d="M304 160 L372 106" marker-end="url(#lmk5-ah-accent)" />
      <path class="l l-thin l-dash" d="M304 160 L376 142" />
      <path class="l-accent" d="M304 160 L372 178" marker-end="url(#lmk5-ah-accent)" />
      <path class="l l-thin l-dash" d="M304 160 L376 214" />
      <path class="l l-thin l-dash" d="M304 160 L376 250" />
      <path class="l l-thin l-dash" d="M304 160 L376 286" />

      <rect class="n-plain" x="376" y="20" width="120" height="28" rx="6" />
      <text class="t-sm t-muted" x="436" y="34">Uzman 0</text>
      <rect class="n-plain" x="376" y="56" width="120" height="28" rx="6" />
      <text class="t-sm t-muted" x="436" y="70">Uzman 1</text>
      <rect class="n-accent" x="376" y="92" width="120" height="28" rx="6" />
      <text class="t-sm t-b t-on-accent" x="436" y="106">Uzman 2</text>
      <rect class="n-plain" x="376" y="128" width="120" height="28" rx="6" />
      <text class="t-sm t-muted" x="436" y="142">Uzman 3</text>
      <rect class="n-accent" x="376" y="164" width="120" height="28" rx="6" />
      <text class="t-sm t-b t-on-accent" x="436" y="178">Uzman 4</text>
      <rect class="n-plain" x="376" y="200" width="120" height="28" rx="6" />
      <text class="t-sm t-muted" x="436" y="214">Uzman 5</text>
      <rect class="n-plain" x="376" y="236" width="120" height="28" rx="6" />
      <text class="t-sm t-muted" x="436" y="250">Uzman 6</text>
      <rect class="n-plain" x="376" y="272" width="120" height="28" rx="6" />
      <text class="t-sm t-muted" x="436" y="286">Uzman 7</text>

      <path class="l-accent" d="M496 106 L544 152" marker-end="url(#lmk5-ah-accent)" />
      <path class="l-accent" d="M496 178 L544 166" marker-end="url(#lmk5-ah-accent)" />
      <text class="t-xs t-b t-accent" x="530" y="94">× 0,613</text>
      <text class="t-xs t-b t-accent" x="532" y="198">× 0,387</text>

      <circle class="n-plain" cx="560" cy="160" r="13" />
      <text class="t-b" x="560" y="160">+</text>

      <path class="l" d="M573 160 H592" marker-end="url(#lmk5-ah)" />
      <rect class="n-tip" x="596" y="130" width="110" height="60" rx="6" />
      <text class="t-b t-on-tip" x="651" y="150">Çıktı</text>
      <text class="t-xs t-on-tip" x="651" y="170">ağırlıklı toplam</text>
    </svg>
  </DiagramFrame>
</template>
