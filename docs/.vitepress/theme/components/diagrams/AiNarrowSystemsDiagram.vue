<template>
  <DiagramFrame caption="Beş dar yapay zeka sistemi. Her biri belirli türde bir girdi alır ve belirli türde bir çıktı üretir. Satranç motoruna bir röntgen görüntüsü vermek anlamsızdır: sistemin bildiği dünya, eğitildiği görevden ibarettir.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="yza9-title yza9-desc">
      <title id="yza9-title">Her biri tek bir iş yapan dar yapay zeka sistemleri</title>
      <desc id="yza9-desc">Beş satır, her satırda girdi, sistem ve çıktı. Satranç konumu, satranç motoru, en iyi hamle. Röntgen görüntüsü, görüntü sınıflayıcı, bulgu olasılığı. Ses kaydı, konuşma tanıma, yazılı metin. İzleme geçmişi, öneri sistemi, önerilen içerik. Kart işlemi, sahtecilik tespiti, şüpheli ya da normal. Sağda ortak sınır kutusu: her sistem tek bir iş için kurulur, başka bir işe kendiliğinden geçemez.</desc>
      <defs>
        <marker id="yza9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="20" width="140" height="44" rx="6" />
      <text class="t-sm" x="80" y="42">Satranç konumu</text>
      <rect class="n-accent" x="172" y="20" width="170" height="44" rx="6" />
      <text class="t-sm t-b t-on-accent" x="257" y="42">Satranç motoru</text>
      <rect class="n" x="364" y="20" width="150" height="44" rx="6" />
      <text class="t-sm" x="439" y="42">En iyi hamle</text>
      <path class="l" d="M150 42 H168" marker-end="url(#yza9-ah)" />
      <path class="l" d="M342 42 H360" marker-end="url(#yza9-ah)" />

      <rect class="n" x="10" y="80" width="140" height="44" rx="6" />
      <text class="t-sm" x="80" y="102">Röntgen görüntüsü</text>
      <rect class="n-accent" x="172" y="80" width="170" height="44" rx="6" />
      <text class="t-sm t-b t-on-accent" x="257" y="102">Görüntü sınıflayıcı</text>
      <rect class="n" x="364" y="80" width="150" height="44" rx="6" />
      <text class="t-sm" x="439" y="102">Bulgu olasılığı</text>
      <path class="l" d="M150 102 H168" marker-end="url(#yza9-ah)" />
      <path class="l" d="M342 102 H360" marker-end="url(#yza9-ah)" />

      <rect class="n" x="10" y="140" width="140" height="44" rx="6" />
      <text class="t-sm" x="80" y="162">Ses kaydı</text>
      <rect class="n-accent" x="172" y="140" width="170" height="44" rx="6" />
      <text class="t-sm t-b t-on-accent" x="257" y="162">Konuşma tanıma</text>
      <rect class="n" x="364" y="140" width="150" height="44" rx="6" />
      <text class="t-sm" x="439" y="162">Yazılı metin</text>
      <path class="l" d="M150 162 H168" marker-end="url(#yza9-ah)" />
      <path class="l" d="M342 162 H360" marker-end="url(#yza9-ah)" />

      <rect class="n" x="10" y="200" width="140" height="44" rx="6" />
      <text class="t-sm" x="80" y="222">İzleme geçmişi</text>
      <rect class="n-accent" x="172" y="200" width="170" height="44" rx="6" />
      <text class="t-sm t-b t-on-accent" x="257" y="222">Öneri sistemi</text>
      <rect class="n" x="364" y="200" width="150" height="44" rx="6" />
      <text class="t-sm" x="439" y="222">Önerilen içerik</text>
      <path class="l" d="M150 222 H168" marker-end="url(#yza9-ah)" />
      <path class="l" d="M342 222 H360" marker-end="url(#yza9-ah)" />

      <rect class="n" x="10" y="260" width="140" height="44" rx="6" />
      <text class="t-sm" x="80" y="282">Kart işlemi</text>
      <rect class="n-accent" x="172" y="260" width="170" height="44" rx="6" />
      <text class="t-sm t-b t-on-accent" x="257" y="282">Sahtecilik tespiti</text>
      <rect class="n" x="364" y="260" width="150" height="44" rx="6" />
      <text class="t-sm" x="439" y="282">Şüpheli / normal</text>
      <path class="l" d="M150 282 H168" marker-end="url(#yza9-ah)" />
      <path class="l" d="M342 282 H360" marker-end="url(#yza9-ah)" />

      <rect class="n-warn" x="550" y="20" width="160" height="284" rx="8" />
      <text class="t-b t-on-warn" x="630" y="110">Ortak sınır</text>
      <text class="t-sm t-on-warn" x="630" y="142">Her sistem tek bir</text>
      <text class="t-sm t-on-warn" x="630" y="160">iş için kurulur.</text>
      <text class="t-sm t-on-warn" x="630" y="190">Başka bir işe</text>
      <text class="t-sm t-on-warn" x="630" y="208">kendiliğinden</text>
      <text class="t-sm t-on-warn" x="630" y="226">geçemez.</text>
    </svg>
  </DiagramFrame>
</template>
