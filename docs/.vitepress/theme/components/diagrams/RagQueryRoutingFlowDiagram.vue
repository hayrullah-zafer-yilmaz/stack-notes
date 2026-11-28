<template>
  <DiagramFrame caption="Sorgu yönlendirme. Sorguyu anlama adımı amacı, varlıkları ve kısıtları çıkarır; yönlendirici önce kuralları, sonra rota örneklerine benzerliği, en son bir LLM'i dener ve her katman emin olamadığında bir sonrakine bırakır. Hedefler belge indeksleri, bir SQL aracı ya da getirmesiz cevap olabilir. Hiçbir hedeften emin olunamazsa birden çok indeks aranır ve sonuçlar RRF ile birleştirilir.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="r08a-title r08a-desc">
      <title id="r08a-title">Sorgu yönlendirme akışı</title>
      <desc id="r08a-desc">Soldan sağa: sorgu, sorguyu anlama adımı ve üç katmanlı yönlendirici. Yönlendiricinin katmanları sırayla kurallar, rota örneklerine benzerlik ve yapılandırılmış çıktı veren bir LLM'dir. Yönlendiriciden dört hedefe ok çıkar: İK politikaları indeksi, ürün belgeleri indeksi, izin bakiyesi için SQL aracı ve getirmesiz cevap. Kesikli bir ok, emin olunamadığında birden çok indeksin aranıp RRF ile birleştirildiği yedek yola gider.</desc>
      <defs>
        <marker id="r08a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="125" width="90" height="50" rx="8" />
      <text class="t-sm t-b" x="65" y="143">Sorgu</text>
      <text class="t-xs t-muted" x="65" y="160">doğal dilde</text>

      <path class="l" d="M110 150 H134" marker-end="url(#r08a-ah)" />

      <rect class="n-info" x="138" y="112" width="124" height="76" rx="8" />
      <text class="t-sm t-b t-on-info" x="200" y="134">Sorguyu anlama</text>
      <text class="t-xs t-on-info" x="200" y="154">amaç, varlıklar,</text>
      <text class="t-xs t-on-info" x="200" y="170">kısıtlar</text>

      <path class="l" d="M262 150 H282" marker-end="url(#r08a-ah)" />

      <rect class="n-accent" x="286" y="34" width="164" height="232" rx="10" />
      <text class="t-sm t-b t-on-accent" x="368" y="54">Yönlendirici</text>

      <rect class="n-plain" x="298" y="72" width="140" height="44" rx="6" />
      <text class="t-sm t-b" x="368" y="88">1. Kurallar</text>
      <text class="t-xs t-muted" x="368" y="105">regex, arayüz seçimi</text>

      <path class="l l-thin" d="M368 116 V132" marker-end="url(#r08a-ah)" />

      <rect class="n-plain" x="298" y="136" width="140" height="44" rx="6" />
      <text class="t-sm t-b" x="368" y="152">2. Benzerlik</text>
      <text class="t-xs t-muted" x="368" y="169">rota örneklerine göre</text>

      <path class="l l-thin" d="M368 180 V196" marker-end="url(#r08a-ah)" />

      <rect class="n-plain" x="298" y="200" width="140" height="44" rx="6" />
      <text class="t-sm t-b" x="368" y="216">3. LLM</text>
      <text class="t-xs t-muted" x="368" y="233">yapılandırılmış çıktı</text>

      <text class="t-xs t-on-accent" x="368" y="256">emin değilse sonraki</text>

      <path class="l" d="M450 150 L496 60" marker-end="url(#r08a-ah)" />
      <path class="l" d="M450 150 L496 114" marker-end="url(#r08a-ah)" />
      <path class="l" d="M450 150 L496 168" marker-end="url(#r08a-ah)" />
      <path class="l" d="M450 150 L496 222" marker-end="url(#r08a-ah)" />
      <path class="l l-dash" d="M450 240 L496 282" marker-end="url(#r08a-ah)" />

      <rect class="n-info" x="500" y="40" width="200" height="40" rx="8" />
      <text class="t-sm t-b t-on-info" x="600" y="60">İK politikaları indeksi</text>

      <rect class="n-info" x="500" y="94" width="200" height="40" rx="8" />
      <text class="t-sm t-b t-on-info" x="600" y="114">Ürün belgeleri indeksi</text>

      <rect class="n-tip" x="500" y="148" width="200" height="40" rx="8" />
      <text class="t-sm t-b t-on-tip" x="600" y="168">İzin bakiyesi: SQL aracı</text>

      <rect class="n-plain" x="500" y="202" width="200" height="40" rx="8" />
      <text class="t-sm t-b" x="600" y="222">Getirmesiz cevap</text>

      <rect class="n-ghost" x="500" y="260" width="200" height="48" rx="8" />
      <text class="t-sm t-b" x="600" y="277">Yedek: birden çok indeks</text>
      <text class="t-xs t-muted" x="600" y="295">sonuçlar RRF ile birleşir</text>
    </svg>
  </DiagramFrame>
</template>
