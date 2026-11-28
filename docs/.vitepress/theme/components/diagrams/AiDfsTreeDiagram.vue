<template>
  <DiagramFrame caption="Derinlik öncelikli arama, İzmir'den başlayıp her seferinde ilk komşuya inerek tek bir dalı sonuna kadar izler. Denizli bir çıkmazdır: arama Uşak'a geri döner ve sıradaki komşuyu dener. Balıkesir yığına girer ama hedef bulunduğu için hiç açılmaz. Daire içindeki sayılar ziyaret sırasıdır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="yze4-title yze4-desc">
      <title id="yze4-title">Derinlik öncelikli aramanın izlediği dal ve geri izleme</title>
      <desc id="yze4-desc">Üst satırda İzmir, Manisa, Uşak, Kütahya, Afyon ve Eskişehir soldan sağa oklarla bağlıdır. Uşak'tan aşağı Denizli'ye bir ok iner ve kırmızı kesikli bir okla Uşak'a geri dönülür. İzmir'in altında kesikli çerçeveli Balıkesir yığında bekler. Bulunan yol 5 kenar ve 620 kilometredir.</desc>
      <defs>
        <marker id="yze4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yze4-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yze4-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="62" y="40">derinlik 0</text>
      <text class="t-xs t-muted" x="181" y="40">derinlik 1</text>
      <text class="t-xs t-muted" x="300" y="40">derinlik 2</text>
      <text class="t-xs t-muted" x="419" y="40">derinlik 3</text>
      <text class="t-xs t-muted" x="538" y="40">derinlik 4</text>
      <text class="t-xs t-muted" x="657" y="40">derinlik 5</text>

      <path class="l-accent" d="M110 90 H129" marker-end="url(#yze4-ah-accent)" />
      <path class="l-accent" d="M229 90 H248" marker-end="url(#yze4-ah-accent)" />
      <path class="l-accent" d="M348 90 H367" marker-end="url(#yze4-ah-accent)" />
      <path class="l-accent" d="M467 90 H486" marker-end="url(#yze4-ah-accent)" />
      <path class="l-accent" d="M586 90 H605" marker-end="url(#yze4-ah-accent)" />

      <rect class="n-accent" x="14" y="72" width="96" height="36" rx="6" />
      <text class="t-b t-on-accent" x="62" y="90">İzmir</text>
      <rect class="n" x="133" y="72" width="96" height="36" rx="6" />
      <text class="t-b" x="181" y="90">Manisa</text>
      <rect class="n" x="252" y="72" width="96" height="36" rx="6" />
      <text class="t-b" x="300" y="90">Uşak</text>
      <rect class="n" x="371" y="72" width="96" height="36" rx="6" />
      <text class="t-b" x="419" y="90">Kütahya</text>
      <rect class="n" x="490" y="72" width="96" height="36" rx="6" />
      <text class="t-b" x="538" y="90">Afyon</text>
      <rect class="n-tip" x="609" y="72" width="96" height="36" rx="6" />
      <text class="t-b t-on-tip" x="657" y="90">Eskişehir</text>

      <path class="l" d="M288 108 V174" marker-end="url(#yze4-ah)" />
      <path class="l-danger l-dash" d="M314 176 V112" marker-end="url(#yze4-ah-danger)" />
      <text class="t-xs t-danger t-start" x="324" y="144">geri dön</text>
      <rect class="n-warn" x="252" y="178" width="96" height="36" rx="6" />
      <text class="t-b t-on-warn" x="300" y="196">Denizli</text>
      <text class="t-xs t-warn" x="300" y="230">çıkmaz: yeni komşu yok</text>

      <path class="l l-dash" d="M62 108 V174" marker-end="url(#yze4-ah)" />
      <rect class="n-ghost" x="14" y="178" width="96" height="36" rx="6" />
      <text class="t-b t-muted" x="62" y="196">Balıkesir</text>
      <text class="t-xs t-muted" x="62" y="230">yığında bekliyor</text>

      <circle class="dot" cx="14" cy="72" r="10" />
      <text class="t-xs t-b" x="14" y="72">1</text>
      <circle class="dot" cx="133" cy="72" r="10" />
      <text class="t-xs t-b" x="133" y="72">2</text>
      <circle class="dot" cx="252" cy="72" r="10" />
      <text class="t-xs t-b" x="252" y="72">3</text>
      <circle class="dot" cx="252" cy="178" r="10" />
      <text class="t-xs t-b" x="252" y="178">4</text>
      <circle class="dot" cx="371" cy="72" r="10" />
      <text class="t-xs t-b" x="371" y="72">5</text>
      <circle class="dot" cx="490" cy="72" r="10" />
      <text class="t-xs t-b" x="490" y="72">6</text>
      <circle class="dot" cx="609" cy="72" r="10" />
      <text class="t-xs t-b" x="609" y="72">7</text>

      <rect class="n-accent" x="400" y="168" width="300" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="550" y="187">Bulunan yol: 5 kenar, 620 km</text>
      <text class="t-xs t-on-accent" x="550" y="207">İzmir, Manisa, Uşak, Kütahya, Afyon, Eskişehir</text>

      <text class="t-xs t-muted" x="360" y="272">BFS aynı haritada 3 kenarlı (475 km), A* ise en kısa (450 km) yolu bulur.</text>
    </svg>
  </DiagramFrame>
</template>
