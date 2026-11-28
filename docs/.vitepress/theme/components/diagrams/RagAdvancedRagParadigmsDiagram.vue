<template>
  <DiagramFrame caption="Gao ve arkadaşlarının (2023/2024) üç RAG paradigması, sadeleştirilmiş çizim. Basit RAG üç adımlık sabit bir zincirdir. Gelişmiş RAG aynı zincire getirme öncesi ve sonrası adımlar ekler, ama zincir hala tek yönlüdür. Modüler RAG adımları değiştirilebilir modüllere ayırır; akış yönlendirilebilir, dallanabilir ve tekrar edebilir.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="r09p-title r09p-desc">
      <title id="r09p-title">Basit, gelişmiş ve modüler RAG karşılaştırması</title>
      <desc id="r09p-desc">Üç sütun. Basit RAG: indeksleme, getirme, üretim alt alta. Gelişmiş RAG: indeksleme, getirme öncesi, getirme, getirme sonrası, üretim alt alta; getirme öncesi ve sonrası vurgulu. Modüler RAG: yönlendirme, ardından yan yana getirme ve arama, ardından birleştirme ve üretim; üretimden yönlendirmeye geri dönen bir ok döngüyü gösterir. Her sütunun altında kısa bir not: sabit zincir, zincir ve iyileştirmeler, değiştirilebilir modüller.</desc>
      <defs>
        <marker id="r09p-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="130" y="30">Basit RAG</text>
      <rect class="n" x="40" y="50" width="180" height="34" rx="6" />
      <text class="t-sm" x="130" y="67">İndeksleme</text>
      <path class="l" d="M130 84 V92" marker-end="url(#r09p-ah)" />
      <rect class="n" x="40" y="96" width="180" height="34" rx="6" />
      <text class="t-sm" x="130" y="113">Getirme</text>
      <path class="l" d="M130 130 V138" marker-end="url(#r09p-ah)" />
      <rect class="n" x="40" y="142" width="180" height="34" rx="6" />
      <text class="t-sm" x="130" y="159">Üretim</text>
      <text class="t-xs t-muted" x="130" y="306">sabit zincir</text>

      <text class="t-sm t-b" x="360" y="30">Gelişmiş RAG</text>
      <rect class="n" x="270" y="50" width="180" height="34" rx="6" />
      <text class="t-sm" x="360" y="67">İndeksleme</text>
      <path class="l" d="M360 84 V92" marker-end="url(#r09p-ah)" />
      <rect class="n-accent" x="270" y="96" width="180" height="34" rx="6" />
      <text class="t-sm t-on-accent" x="360" y="113">Getirme öncesi</text>
      <path class="l" d="M360 130 V138" marker-end="url(#r09p-ah)" />
      <rect class="n" x="270" y="142" width="180" height="34" rx="6" />
      <text class="t-sm" x="360" y="159">Getirme</text>
      <path class="l" d="M360 176 V184" marker-end="url(#r09p-ah)" />
      <rect class="n-accent" x="270" y="188" width="180" height="34" rx="6" />
      <text class="t-sm t-on-accent" x="360" y="205">Getirme sonrası</text>
      <path class="l" d="M360 222 V230" marker-end="url(#r09p-ah)" />
      <rect class="n" x="270" y="234" width="180" height="34" rx="6" />
      <text class="t-sm" x="360" y="251">Üretim</text>
      <text class="t-xs t-muted" x="360" y="306">zincir ve iyileştirmeler</text>

      <text class="t-sm t-b" x="590" y="30">Modüler RAG</text>
      <rect class="n-info" x="500" y="50" width="180" height="34" rx="6" />
      <text class="t-sm t-on-info" x="590" y="67">Yönlendirme</text>
      <path class="l" d="M545 84 V92" marker-end="url(#r09p-ah)" />
      <path class="l" d="M635 84 V92" marker-end="url(#r09p-ah)" />
      <rect class="n" x="500" y="96" width="85" height="34" rx="6" />
      <text class="t-sm" x="542.5" y="113">Getirme</text>
      <rect class="n" x="595" y="96" width="85" height="34" rx="6" />
      <text class="t-sm" x="637.5" y="113">Arama</text>
      <path class="l" d="M545 130 V138" marker-end="url(#r09p-ah)" />
      <path class="l" d="M635 130 V138" marker-end="url(#r09p-ah)" />
      <rect class="n-info" x="500" y="142" width="180" height="34" rx="6" />
      <text class="t-sm t-on-info" x="590" y="159">Birleştirme</text>
      <path class="l" d="M590 176 V184" marker-end="url(#r09p-ah)" />
      <rect class="n" x="500" y="188" width="180" height="34" rx="6" />
      <text class="t-sm" x="590" y="205">Üretim</text>
      <path class="l l-dash" d="M680 205 H700 V67 H684" marker-end="url(#r09p-ah)" />
      <text class="t-xs t-muted" x="590" y="244">gerekirse tekrar</text>
      <text class="t-xs t-muted" x="590" y="306">değiştirilebilir modüller</text>
    </svg>
  </DiagramFrame>
</template>
