<template>
  <DiagramFrame caption="ColBERT'in RAG hattına girebileceği iki yer. Üstte ilk aşama getirici olarak: sorunun her token vektörü indekste aranır, bulunan vektörlerin belgeleri birleştirilir ve yalnızca bu adaylar tam MaxSim ile puanlanır. Altta yeniden sıralayıcı olarak: BM25 ya da tek vektörlü arama aday getirir, ColBERT önceden saklanmış token vektörleriyle bu adayları puanlar. İki durumda da bedel, parçaların token vektörlerini saklamaktır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r09f-title r09f-desc">
      <title id="r09f-title">ColBERT'in RAG'de iki kullanım biçimi</title>
      <desc id="r09f-desc">İki yatay akış. Üstteki akış: soru token vektörleri, token indeksinde arama, aday belgelerin birleşimi, tam MaxSim, bağlam. Alttaki akış: BM25 ya da vektör aramasıyla k aday, saklanmış token vektörleri, MaxSim puanlama, eşik ve ilk n, bağlam. Altta bir uyarı: her parça için token sayısı kadar vektör saklanır.</desc>
      <defs>
        <marker id="r09f-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="21" y="22">1. İlk aşama getirici olarak</text>

      <rect class="n-info" x="21" y="36" width="118" height="60" rx="8" />
      <text class="t-xs t-b t-on-info" x="80" y="58">Soru vektörleri</text>
      <text class="t-xs t-on-info" x="80" y="76">32 token vektörü</text>
      <path class="l" d="M139 66 H157" marker-end="url(#r09f-ah)" />
      <rect class="n" x="161" y="36" width="118" height="60" rx="8" />
      <text class="t-xs t-b" x="220" y="58">Token indeksi</text>
      <text class="t-xs" x="220" y="76">token başına arama</text>
      <path class="l" d="M279 66 H297" marker-end="url(#r09f-ah)" />
      <rect class="n" x="301" y="36" width="118" height="60" rx="8" />
      <text class="t-xs t-b" x="360" y="58">Aday belgeler</text>
      <text class="t-xs" x="360" y="76">birleştirilir</text>
      <path class="l" d="M419 66 H437" marker-end="url(#r09f-ah)" />
      <rect class="n-accent" x="441" y="36" width="118" height="60" rx="8" />
      <text class="t-xs t-b t-on-accent" x="500" y="58">Tam MaxSim</text>
      <text class="t-xs t-on-accent" x="500" y="76">adaylar puanlanır</text>
      <path class="l" d="M559 66 H577" marker-end="url(#r09f-ah)" />
      <rect class="n-tip" x="581" y="36" width="118" height="60" rx="8" />
      <text class="t-xs t-b t-on-tip" x="640" y="58">Bağlam</text>
      <text class="t-xs t-on-tip" x="640" y="76">ilk n parça</text>
      <text class="t-xs t-info" x="220" y="112">kazanç: ilk aşamada duyarlılık</text>

      <text class="t-sm t-b t-start" x="21" y="144">2. Yeniden sıralayıcı olarak</text>

      <rect class="n-info" x="21" y="158" width="118" height="60" rx="8" />
      <text class="t-xs t-b t-on-info" x="80" y="180">BM25 / vektör</text>
      <text class="t-xs t-on-info" x="80" y="198">k aday</text>
      <path class="l" d="M139 188 H157" marker-end="url(#r09f-ah)" />
      <rect class="n" x="161" y="158" width="118" height="60" rx="8" />
      <text class="t-xs t-b" x="220" y="180">Saklanmış token</text>
      <text class="t-xs" x="220" y="198">vektörleri</text>
      <path class="l" d="M279 188 H297" marker-end="url(#r09f-ah)" />
      <rect class="n-accent" x="301" y="158" width="118" height="60" rx="8" />
      <text class="t-xs t-b t-on-accent" x="360" y="180">MaxSim</text>
      <text class="t-xs t-on-accent" x="360" y="198">k aday puanlanır</text>
      <path class="l" d="M419 188 H437" marker-end="url(#r09f-ah)" />
      <rect class="n-warn" x="441" y="158" width="118" height="60" rx="8" />
      <text class="t-xs t-b t-on-warn" x="500" y="180">Seçim</text>
      <text class="t-xs t-on-warn" x="500" y="198">eşik + ilk n</text>
      <path class="l" d="M559 188 H577" marker-end="url(#r09f-ah)" />
      <rect class="n-tip" x="581" y="158" width="118" height="60" rx="8" />
      <text class="t-xs t-b t-on-tip" x="640" y="180">Bağlam</text>
      <text class="t-xs t-on-tip" x="640" y="198">n parça</text>

      <rect class="n-ghost" x="21" y="232" width="678" height="28" rx="6" />
      <text class="t-xs t-warn" x="360" y="246">Bedel: her parça için token sayısı kadar vektör saklanır (sıkıştırma: ColBERTv2).</text>
    </svg>
  </DiagramFrame>
</template>
