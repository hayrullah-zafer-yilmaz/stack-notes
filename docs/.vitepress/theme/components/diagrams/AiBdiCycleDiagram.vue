<template>
  <DiagramFrame caption="BDI döngüsü. Ajan algıyla inançlarını günceller, inançlarına göre arzular (seçenekler) üretir, bunlardan birine bağlanarak niyet edinir, niyetini gerçekleştiren bir plan seçer ve planın sıradaki adımını uygular. Döngü her turda yeniden başlar; niyet yalnızca gerektiğinde değiştirilir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="yzh3-title yzh3-desc">
      <title id="yzh3-title">İnanç, arzu, niyet (BDI) döngüsü</title>
      <desc id="yzh3-desc">Solda uzun bir ortam kutusu vardır. Üst sırada inançlar, arzular ve niyetler kutuları soldan sağa oklarla bağlıdır. Niyetlerden aşağıya planlar kutusuna, oradan sola eylem kutusuna, eylemden de ortama ok gider. Ortamdan inançlara giden ok algıyı gösterir.</desc>
      <defs>
        <marker id="yzh3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzh3-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="36" width="120" height="190" rx="6" />
      <text class="t-b" x="80" y="131">Ortam</text>

      <rect class="n-info" x="180" y="36" width="150" height="70" rx="6" />
      <text class="t-b t-on-info" x="255" y="58">İnançlar</text>
      <text class="t-xs t-on-info" x="255" y="78">dünya hakkında</text>
      <text class="t-xs t-on-info" x="255" y="92">bildikleri</text>

      <rect class="n-info" x="365" y="36" width="150" height="70" rx="6" />
      <text class="t-b t-on-info" x="440" y="58">Arzular</text>
      <text class="t-xs t-on-info" x="440" y="78">istenen durumlar</text>
      <text class="t-xs t-on-info" x="440" y="92">(seçenekler)</text>

      <rect class="n-accent" x="550" y="36" width="150" height="70" rx="6" />
      <text class="t-b t-on-accent" x="625" y="58">Niyetler</text>
      <text class="t-xs t-on-accent" x="625" y="78">bağlanılan arzular</text>
      <text class="t-xs t-on-accent" x="625" y="92">(taahhüt)</text>

      <rect class="n" x="550" y="156" width="150" height="70" rx="6" />
      <text class="t-b" x="625" y="178">Planlar</text>
      <text class="t-xs t-muted" x="625" y="198">niyete götüren</text>
      <text class="t-xs t-muted" x="625" y="212">eylem dizileri</text>

      <rect class="n-tip" x="365" y="156" width="150" height="70" rx="6" />
      <text class="t-b t-on-tip" x="440" y="178">Eylem</text>
      <text class="t-xs t-on-tip" x="440" y="198">planın sıradaki</text>
      <text class="t-xs t-on-tip" x="440" y="212">adımı</text>

      <path class="l" d="M140 71 H176" marker-end="url(#yzh3-ah)" />
      <text class="t-xs t-muted" x="160" y="22">algı</text>
      <path class="l" d="M330 71 H361" marker-end="url(#yzh3-ah)" />
      <text class="t-xs t-muted" x="347" y="22">seçenek üret</text>
      <path class="l-accent" d="M515 71 H546" marker-end="url(#yzh3-ah-accent)" />
      <text class="t-xs t-accent" x="532" y="22">müzakere et</text>
      <path class="l" d="M625 106 V152" marker-end="url(#yzh3-ah)" />
      <text class="t-xs t-muted t-end" x="615" y="131">araç-amaç akıl yürütme</text>
      <path class="l" d="M550 191 H519" marker-end="url(#yzh3-ah)" />
      <path class="l" d="M365 191 H144" marker-end="url(#yzh3-ah)" />
      <text class="t-xs t-muted" x="255" y="179">eylem</text>
    </svg>
  </DiagramFrame>
</template>
