<template>
  <DiagramFrame caption="Yaklaşık bir indeksle filtreli sorgu. HNSW önce filtreye bakmadan hnsw.ef_search kadar (varsayılan 40) aday getirir. Satırların yalnızca %10'u WHERE koşuluna uyuyorsa, bu adaylardan ortalama 4'ü kalır ve LIMIT 10 yazmış olsanız bile 4 satır alırsınız. pgvector 0.8.0 ile gelen yinelemeli tarama açıksa indeks, yeterli satır bulunana dek taramayı sürdürür.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcj2-title vcj2-desc">
      <title id="vcj2-title">pgvector'de filtre indeks taramasından sonra uygulanır</title>
      <desc id="vcj2-desc">Solda 40 küçük kareden oluşan bir aday ızgarası; yalnızca 4 kare vurgulu, bunlar filtreye uyan satırlar. Ortada WHERE kategori koşulu kutusu. Sağda "4 satır döner, 10 istenmişti" yazan bir uyarı kutusu. Alttan sonuç kutusundan indekse geri dönen kesikli bir ok: yinelemeli tarama, daha çok aday getirir.</desc>
      <defs>
        <marker id="vcj2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcj2-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="20" width="230" height="200" rx="6" />
      <text class="t-b" x="135" y="44">1. HNSW indeks taraması</text>
      <text class="t-xs t-muted" x="135" y="64">filtreye bakmadan ef_search = 40 aday</text>
      <rect class="n" x="40" y="96" width="14" height="14" rx="2" />
      <rect class="n" x="60" y="96" width="14" height="14" rx="2" />
      <rect class="n" x="80" y="96" width="14" height="14" rx="2" />
      <rect class="n-accent" x="100" y="96" width="14" height="14" rx="2" />
      <rect class="n" x="120" y="96" width="14" height="14" rx="2" />
      <rect class="n" x="140" y="96" width="14" height="14" rx="2" />
      <rect class="n" x="160" y="96" width="14" height="14" rx="2" />
      <rect class="n" x="180" y="96" width="14" height="14" rx="2" />
      <rect class="n" x="200" y="96" width="14" height="14" rx="2" />
      <rect class="n" x="220" y="96" width="14" height="14" rx="2" />
      <rect class="n" x="40" y="116" width="14" height="14" rx="2" />
      <rect class="n-accent" x="60" y="116" width="14" height="14" rx="2" />
      <rect class="n" x="80" y="116" width="14" height="14" rx="2" />
      <rect class="n" x="100" y="116" width="14" height="14" rx="2" />
      <rect class="n" x="120" y="116" width="14" height="14" rx="2" />
      <rect class="n" x="140" y="116" width="14" height="14" rx="2" />
      <rect class="n" x="160" y="116" width="14" height="14" rx="2" />
      <rect class="n" x="180" y="116" width="14" height="14" rx="2" />
      <rect class="n" x="200" y="116" width="14" height="14" rx="2" />
      <rect class="n" x="220" y="116" width="14" height="14" rx="2" />
      <rect class="n" x="40" y="136" width="14" height="14" rx="2" />
      <rect class="n" x="60" y="136" width="14" height="14" rx="2" />
      <rect class="n" x="80" y="136" width="14" height="14" rx="2" />
      <rect class="n" x="100" y="136" width="14" height="14" rx="2" />
      <rect class="n-accent" x="120" y="136" width="14" height="14" rx="2" />
      <rect class="n" x="140" y="136" width="14" height="14" rx="2" />
      <rect class="n" x="160" y="136" width="14" height="14" rx="2" />
      <rect class="n" x="180" y="136" width="14" height="14" rx="2" />
      <rect class="n" x="200" y="136" width="14" height="14" rx="2" />
      <rect class="n" x="220" y="136" width="14" height="14" rx="2" />
      <rect class="n" x="40" y="156" width="14" height="14" rx="2" />
      <rect class="n" x="60" y="156" width="14" height="14" rx="2" />
      <rect class="n" x="80" y="156" width="14" height="14" rx="2" />
      <rect class="n" x="100" y="156" width="14" height="14" rx="2" />
      <rect class="n" x="120" y="156" width="14" height="14" rx="2" />
      <rect class="n" x="140" y="156" width="14" height="14" rx="2" />
      <rect class="n-accent" x="160" y="156" width="14" height="14" rx="2" />
      <rect class="n" x="180" y="156" width="14" height="14" rx="2" />
      <rect class="n" x="200" y="156" width="14" height="14" rx="2" />
      <rect class="n" x="220" y="156" width="14" height="14" rx="2" />
      <text class="t-xs" x="135" y="196">vurgulu: koşula uyan 4 aday</text>

      <path class="l" d="M250 120 H286" marker-end="url(#vcj2-ah)" />

      <rect class="n-info" x="290" y="70" width="170" height="100" rx="6" />
      <text class="t-b t-on-info" x="375" y="98">2. Filtre</text>
      <text class="t-sm t-mono t-on-info" x="375" y="124">WHERE kategori = 'x'</text>
      <text class="t-xs t-on-info" x="375" y="148">satırların %10'u uyar</text>

      <path class="l" d="M460 120 H496" marker-end="url(#vcj2-ah)" />

      <rect class="n-warn" x="500" y="70" width="200" height="100" rx="6" />
      <text class="t-b t-on-warn" x="600" y="98">3. Sonuç</text>
      <text class="t-sm t-on-warn" x="600" y="124">4 satır döner</text>
      <text class="t-xs t-on-warn" x="600" y="148">LIMIT 10 istenmişti</text>

      <path class="l-dash l-tip" d="M600 170 V256 H135 V224" marker-end="url(#vcj2-aht)" />
      <text class="t-sm t-tip" x="368" y="248">hnsw.iterative_scan (0.8.0): yeterli satır yoksa taramayı sürdür</text>
      <text class="t-xs t-muted" x="368" y="276">ya da filtreye özel kısmi indeks: CREATE INDEX ... WHERE (kategori = 'x')</text>
    </svg>
  </DiagramFrame>
</template>
