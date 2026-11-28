<template>
  <DiagramFrame caption="Solda yoğun bir katman: her token, ileri beslemeli ağın bütün parametrelerinden geçer. Sağda bir MoE katmanı: yönlendirici her token için 8 uzmandan 2'sini seçer, yalnızca bu ikisi çalışır ve çıktıları yönlendiricinin verdiği ağırlıklarla toplanır. Ağırlıklar (0,7 ve 0,3) örnek değerlerdir.">
    <svg viewBox="0 0 720 360" role="img" aria-labelledby="lml1-title lml1-desc">
      <title id="lml1-title">Yoğun katman ile uzman karışımı katmanının karşılaştırması</title>
      <desc id="lml1-desc">Sol tarafta token vektörü tek bir büyük ileri beslemeli ağa girer ve çıktı üretir. Sağ tarafta token vektörü önce yönlendiriciye girer. Yönlendirici sekiz uzmandan U2'yi 0,7 ve U5'i 0,3 ağırlıkla seçer. Diğer altı uzman boşta kalır. İki uzmanın çıktısı ağırlıklı olarak toplanır ve katmanın çıktısı olur.</desc>
      <defs>
        <marker id="lml1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lml1-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="135" y="24">Yoğun katman</text>
      <text class="t-b" x="495" y="24">MoE katmanı</text>
      <path class="l l-thin l-dash" d="M265 14 V346" />

      <rect class="n" x="60" y="50" width="150" height="36" rx="6" />
      <text class="t-sm" x="135" y="68">token vektörü</text>
      <path class="l" d="M135 86 V106" marker-end="url(#lml1-ah)" />

      <rect class="n-strong" x="40" y="110" width="190" height="160" rx="6" />
      <text class="t-b" x="135" y="160">İleri beslemeli ağ</text>
      <text class="t-sm t-muted" x="135" y="182">(FFN)</text>
      <text class="t-xs t-muted" x="135" y="214">tüm parametreler</text>
      <text class="t-xs t-muted" x="135" y="232">her token'da çalışır</text>
      <path class="l" d="M135 270 V302" marker-end="url(#lml1-ah)" />

      <rect class="n" x="60" y="306" width="150" height="34" rx="6" />
      <text class="t-sm" x="135" y="323">çıktı</text>

      <rect class="n" x="420" y="50" width="150" height="36" rx="6" />
      <text class="t-sm" x="495" y="68">token vektörü</text>
      <path class="l" d="M495 86 V100" marker-end="url(#lml1-ah)" />

      <rect class="n-info" x="400" y="104" width="190" height="44" rx="6" />
      <text class="t-b t-on-info" x="495" y="119">Yönlendirici</text>
      <text class="t-xs t-on-info" x="495" y="136">(router)</text>

      <rect class="n-ghost" x="292" y="176" width="44" height="44" rx="6" />
      <text class="t-sm t-muted" x="314" y="198">U1</text>
      <rect class="n-accent" x="344" y="176" width="44" height="44" rx="6" />
      <text class="t-sm t-b t-on-accent" x="366" y="198">U2</text>
      <rect class="n-ghost" x="396" y="176" width="44" height="44" rx="6" />
      <text class="t-sm t-muted" x="418" y="198">U3</text>
      <rect class="n-ghost" x="448" y="176" width="44" height="44" rx="6" />
      <text class="t-sm t-muted" x="470" y="198">U4</text>
      <rect class="n-accent" x="500" y="176" width="44" height="44" rx="6" />
      <text class="t-sm t-b t-on-accent" x="522" y="198">U5</text>
      <rect class="n-ghost" x="552" y="176" width="44" height="44" rx="6" />
      <text class="t-sm t-muted" x="574" y="198">U6</text>
      <rect class="n-ghost" x="604" y="176" width="44" height="44" rx="6" />
      <text class="t-sm t-muted" x="626" y="198">U7</text>
      <rect class="n-ghost" x="656" y="176" width="44" height="44" rx="6" />
      <text class="t-sm t-muted" x="678" y="198">U8</text>

      <path class="l-accent" d="M470 148 L370 172" marker-end="url(#lml1-ah-accent)" />
      <path class="l-accent" d="M520 148 L522 172" marker-end="url(#lml1-ah-accent)" />
      <text class="t-xs t-b t-accent" x="384" y="156">0,7</text>
      <text class="t-xs t-b t-accent" x="540" y="160">0,3</text>

      <path class="l-accent" d="M366 220 L440 246" marker-end="url(#lml1-ah-accent)" />
      <path class="l-accent" d="M522 220 L550 246" marker-end="url(#lml1-ah-accent)" />
      <text class="t-xs t-muted t-end" x="700" y="236">kalan 6 uzman boşta</text>

      <rect class="n-tip" x="385" y="250" width="220" height="40" rx="6" />
      <text class="t-b t-on-tip" x="495" y="270">0,7·U2 + 0,3·U5</text>
      <path class="l" d="M495 290 V302" marker-end="url(#lml1-ah)" />

      <rect class="n" x="420" y="306" width="150" height="34" rx="6" />
      <text class="t-sm" x="495" y="323">çıktı</text>
    </svg>
  </DiagramFrame>
</template>
