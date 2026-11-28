<template>
  <DiagramFrame caption="Hedef tabanlı ajan. Model tabanlı ajanın bildiklerine iki şey eklenir: bir hedef ve eylemlerin sonucunu önceden hesaplama yeteneği. Ajan, olası eylem dizilerinin dünyayı nereye götüreceğini arama ile dener ve hedefe ulaştıran diziyi seçer.">
    <svg viewBox="0 0 720 440" role="img" aria-labelledby="yzh8-title yzh8-desc">
      <title id="yzh8-title">Hedef tabanlı ajanın yapısı</title>
      <desc id="yzh8-desc">Ajanın sağ sütununda algılayıcılar, dünya şu an nasıl, bu eylemi yaparsam dünya nasıl olur, hangi eylemi yapmalıyım ve eyleyiciler kutuları vardır. Sol sütunda iç durum, dünya nasıl değişir, eylemlerim ne yapar ve hedefler kutuları bulunur. Hedefler kutusu eylem seçimine bağlanır; tahmin kutusundan eylem seçimine giden okun yanında arama yazar.</desc>
      <defs>
        <marker id="yzh8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzh8-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="10" width="520" height="420" rx="10" />
      <text class="t-b t-start" x="40" y="34">Ajan</text>

      <rect class="n-strong" x="580" y="10" width="120" height="420" rx="6" />
      <text class="t-b" x="640" y="220">Ortam</text>

      <rect class="n" x="320" y="30" width="200" height="36" rx="6" />
      <text class="t-sm" x="420" y="48">Algılayıcılar</text>

      <rect class="n-info" x="320" y="90" width="200" height="40" rx="6" />
      <text class="t-sm t-on-info" x="420" y="110">Dünya şu an nasıl?</text>

      <rect class="n-info" x="320" y="150" width="200" height="80" rx="6" />
      <text class="t-sm t-on-info" x="420" y="182">Bu eylemi yaparsam</text>
      <text class="t-sm t-on-info" x="420" y="198">dünya nasıl olur?</text>

      <rect class="n-accent" x="320" y="300" width="200" height="50" rx="6" />
      <text class="t-sm t-b t-on-accent" x="420" y="325">Hangi eylemi yapmalıyım?</text>

      <rect class="n" x="320" y="380" width="200" height="36" rx="6" />
      <text class="t-sm" x="420" y="398">Eyleyiciler</text>

      <rect class="n" x="40" y="90" width="220" height="36" rx="6" />
      <text class="t-sm" x="150" y="108">İç durum</text>
      <rect class="n" x="40" y="150" width="220" height="36" rx="6" />
      <text class="t-sm" x="150" y="168">Dünya nasıl değişir?</text>
      <rect class="n" x="40" y="196" width="220" height="36" rx="6" />
      <text class="t-sm" x="150" y="214">Eylemlerim ne yapar?</text>

      <rect class="n-tip" x="40" y="290" width="220" height="70" rx="6" />
      <text class="t-sm t-b t-on-tip" x="150" y="312">Hedefler</text>
      <text class="t-xs t-on-tip" x="150" y="334">şarj istasyonuna ulaş</text>

      <path class="l" d="M264 108 H316" marker-start="url(#yzh8-ah)" marker-end="url(#yzh8-ah)" />
      <path class="l" d="M260 168 H316" marker-end="url(#yzh8-ah)" />
      <path class="l" d="M260 214 H316" marker-end="url(#yzh8-ah)" />
      <path class="l" d="M260 325 H316" marker-end="url(#yzh8-ah)" />

      <path class="l" d="M580 48 H524" marker-end="url(#yzh8-ah)" />
      <text class="t-xs t-muted" x="560" y="36">algı</text>
      <path class="l" d="M420 66 V86" marker-end="url(#yzh8-ah)" />
      <path class="l" d="M420 130 V146" marker-end="url(#yzh8-ah)" />
      <path class="l-accent" d="M420 230 V296" marker-end="url(#yzh8-ah-accent)" />
      <text class="t-xs t-accent t-start" x="430" y="263">arama (BFS, A*)</text>
      <path class="l" d="M420 350 V376" marker-end="url(#yzh8-ah)" />
      <path class="l" d="M520 398 H576" marker-end="url(#yzh8-ah)" />
      <text class="t-xs t-muted" x="560" y="386">eylem</text>
    </svg>
  </DiagramFrame>
</template>
