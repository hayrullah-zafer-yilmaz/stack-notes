<template>
  <DiagramFrame caption="Bağlamsal getirmenin iki yarısı. Üstte indeksleme: her parça için bir LLM, belgenin tamamını ve parçayı okuyup kısa bir bağlam yazar; bağlam ile özgün parça birlikte hem gömme indeksine hem BM25 indeksine yazılır. Altta sorgu: iki arama ayrı ayrı yapılır, sonuçlar sıra birleştirmeyle tekilleştirilip birleştirilir, yeniden sıralayıcı ilk 150 adaydan ilk 20 parçayı seçer ve bu parçalar cevabı üreten LLM'e gider.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r08l-title r08l-desc">
      <title id="r08l-title">Bağlamsal getirmede indeksleme ve sorgu akışı</title>
      <desc id="r08l-desc">Üst şeritte soldan sağa: belge, bağlam yazan LLM, bağlamlı parça; bağlamlı parçadan iki ok gömme indeksine ve BM25 indeksine gider. Kesikli bir çizgi iki şeridi ayırır. Alt şeritte sorgudan iki ok gömme aramasına ve BM25 aramasına gider; iki arama sıra birleştirme kutusunda birleşir, oradan yeniden sıralayıcıya, oradan da cevabı üreten LLM'e gidilir.</desc>
      <defs>
        <marker id="r08l-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="22">İndeksleme: her parça için bir kez</text>

      <rect class="n" x="20" y="36" width="110" height="56" rx="8" />
      <text class="t-sm t-b" x="75" y="58">Belge</text>
      <text class="t-xs t-muted" x="75" y="76">parçalara bölünür</text>

      <path class="l" d="M130 64 H156" marker-end="url(#r08l-ah)" />

      <rect class="n-info" x="160" y="36" width="170" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="245" y="58">LLM bağlam yazar</text>
      <text class="t-xs t-on-info" x="245" y="76">50–100 token, parça başına</text>

      <path class="l" d="M330 64 H356" marker-end="url(#r08l-ah)" />

      <rect class="n-warn" x="360" y="36" width="160" height="56" rx="8" />
      <text class="t-sm t-b t-on-warn" x="440" y="58">Bağlamlı parça</text>
      <text class="t-xs t-on-warn" x="440" y="76">bağlam + özgün parça</text>

      <path class="l" d="M520 56 L556 45" marker-end="url(#r08l-ah)" />
      <path class="l" d="M520 72 L556 83" marker-end="url(#r08l-ah)" />

      <rect class="n-tip" x="560" y="30" width="140" height="30" rx="6" />
      <text class="t-sm t-b t-on-tip" x="630" y="45">Gömme indeksi</text>
      <rect class="n-tip" x="560" y="68" width="140" height="30" rx="6" />
      <text class="t-sm t-b t-on-tip" x="630" y="83">BM25 indeksi</text>

      <path class="l l-thin l-dash" d="M20 118 H700" />

      <text class="t-sm t-b t-start" x="20" y="138">Sorgu: her istekte</text>

      <rect class="n" x="20" y="180" width="70" height="40" rx="8" />
      <text class="t-sm t-b" x="55" y="200">Sorgu</text>

      <path class="l" d="M90 192 L116 170" marker-end="url(#r08l-ah)" />
      <path class="l" d="M90 208 L116 230" marker-end="url(#r08l-ah)" />

      <rect class="n-plain" x="120" y="148" width="130" height="40" rx="8" />
      <text class="t-sm t-b" x="185" y="164">Gömme araması</text>
      <text class="t-xs t-muted" x="185" y="179">bağlamlı vektörlerde</text>

      <rect class="n-plain" x="120" y="212" width="130" height="40" rx="8" />
      <text class="t-sm t-b" x="185" y="228">BM25 araması</text>
      <text class="t-xs t-muted" x="185" y="243">bağlamlı terimlerde</text>

      <path class="l" d="M250 168 L276 192" marker-end="url(#r08l-ah)" />
      <path class="l" d="M250 232 L276 212" marker-end="url(#r08l-ah)" />

      <rect class="n-plain" x="280" y="172" width="140" height="60" rx="8" />
      <text class="t-sm t-b" x="350" y="196">Sıra birleştirme</text>
      <text class="t-xs t-muted" x="350" y="214">tekilleştirme</text>

      <path class="l" d="M420 202 H446" marker-end="url(#r08l-ah)" />

      <rect class="n-accent" x="450" y="172" width="140" height="60" rx="8" />
      <text class="t-sm t-b t-on-accent" x="520" y="196">Yeniden sıralayıcı</text>
      <text class="t-xs t-on-accent" x="520" y="214">ilk 150 → ilk 20</text>

      <path class="l" d="M590 202 H616" marker-end="url(#r08l-ah)" />

      <rect class="n-info" x="620" y="172" width="80" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="660" y="196">LLM</text>
      <text class="t-xs t-on-info" x="660" y="214">cevap</text>
    </svg>
  </DiagramFrame>
</template>
