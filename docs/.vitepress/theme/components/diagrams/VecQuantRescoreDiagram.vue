<template>
  <DiagramFrame caption="İkili kodlarla yeniden skorlamalı arama. Birinci aşama RAM'deki küçük ikili kodlarla Hamming uzaklığına göre geniş bir aday listesi toplar. İkinci aşama yalnızca bu adayların tam vektörlerini okur ve gerçek benzerliğe göre en iyi k'yı seçer. Alttaki çubuklar sayfadaki denemenin (5.000 vektör, 64 boyut) bellek kullanımını aynı ölçekte gösterir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcd12-title vcd12-desc">
      <title id="vcd12-title">İkili nicemleme ve yeniden skorlama</title>
      <desc id="vcd12-desc">Üstte dört adımlı bir akış: sorgu ikili koda çevrilir; Hamming uzaklığıyla 40 ya da 100 aday seçilir; adayların tam float32 vektörleri diskten okunup gerçek benzerlik hesaplanır; en iyi 10 sonuç döner. Recall@10 değerleri: yalnızca Hamming 0,33, 40 adayla 0,68, 100 adayla 0,89. Altta üç yatay çubuk: float32 1.280.000 bayt, int8 320.000 bayt, ikili 40.000 bayt.</desc>
      <defs>
        <marker id="vcd12-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-warn" x="20" y="30" width="120" height="70" rx="8" />
      <text class="t-sm t-b t-on-warn" x="80" y="54">sorgu</text>
      <text class="t-xs t-on-warn" x="80" y="76">ikili koda çevir</text>
      <path class="l" d="M140 65 H164" marker-end="url(#vcd12-ah)" />

      <rect class="n-accent" x="170" y="30" width="170" height="70" rx="8" />
      <text class="t-sm t-b t-on-accent" x="255" y="50">1. aday toplama</text>
      <text class="t-xs t-on-accent" x="255" y="70">Hamming uzaklığı</text>
      <text class="t-xs t-on-accent" x="255" y="86">RAM: yalnızca ikili kodlar</text>
      <path class="l" d="M340 65 H364" marker-end="url(#vcd12-ah)" />
      <text class="t-xs t-muted" x="352" y="112">40 ya da 100 aday</text>

      <rect class="n-info" x="370" y="30" width="190" height="70" rx="8" />
      <text class="t-sm t-b t-on-info" x="465" y="50">2. yeniden skorlama</text>
      <text class="t-xs t-on-info" x="465" y="70">adayların tam vektörleri</text>
      <text class="t-xs t-on-info" x="465" y="86">(disk) ile gerçek benzerlik</text>
      <path class="l" d="M560 65 H584" marker-end="url(#vcd12-ah)" />

      <rect class="n-tip" x="590" y="30" width="110" height="70" rx="8" />
      <text class="t-sm t-b t-on-tip" x="645" y="58">en iyi 10</text>
      <text class="t-xs t-on-tip" x="645" y="78">sonuç</text>

      <text class="t-xs t-start" x="170" y="134">recall@10: yalnızca Hamming 0,33 · 40 aday 0,68 · 100 aday 0,89</text>

      <text class="t-sm t-b t-start" x="20" y="170">Bellek (5.000 vektör × 64 boyut)</text>
      <text class="t-xs t-b t-end" x="100" y="200">float32</text>
      <rect class="n" x="110" y="190" width="500" height="20" rx="3" />
      <text class="t-xs t-mono t-start" x="618" y="200">1.280.000 B</text>
      <text class="t-xs t-b t-end" x="100" y="236">int8</text>
      <rect class="n-info" x="110" y="226" width="125" height="20" rx="3" />
      <text class="t-xs t-mono t-start" x="243" y="236">320.000 B (4 kat küçük)</text>
      <text class="t-xs t-b t-end" x="100" y="272">ikili</text>
      <rect class="n-accent" x="110" y="262" width="16" height="20" rx="3" />
      <text class="t-xs t-mono t-start" x="134" y="272">40.000 B (32 kat küçük)</text>
    </svg>
  </DiagramFrame>
</template>
