<template>
  <DiagramFrame caption="Gizli boyut, her token'ı temsil eden vektördeki sayıların adedidir. Oyuncak modelimizde bu sayı 4'tür, Llama 3 8B'de 4.096'dır. Vektörün boyu gömme tablosundan son bloğa kadar hiç değişmez. Yalnızca çıktı başlığı bu vektörü sözlük boyutunda bir skor listesine çevirir.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="lmc5-title lmc5-desc">
      <title id="lmc5-title">Gizli boyut: token başına bir sayı dizisi</title>
      <desc id="lmc5-desc">Üstte Kedi token'ı dört sayıdan oluşan bir vektöre bağlanır. Ortada aynı token, 4.096 küçük hücreden oluşan uzun bir şeride bağlanır. Altta gömme, Blok 1, Blok 2, Blok 32 ve çıktı başlığı sıralanır; ilk dördünün altında 4.096, çıktı başlığının altında 128.256 skor yazar.</desc>
      <defs>
        <marker id="lmc5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="34" width="96" height="40" rx="6" />
      <text class="t-b t-on-accent t-mono" x="68" y="54">"Kedi"</text>
      <path class="l" d="M116 54 H146" marker-end="url(#lmc5-ah)" />
      <rect class="n-info" x="150" y="34" width="76" height="40" rx="4" />
      <text class="t-sm t-mono t-on-info" x="188" y="54">0,28</text>
      <rect class="n-info" x="232" y="34" width="76" height="40" rx="4" />
      <text class="t-sm t-mono t-on-info" x="270" y="54">−0,95</text>
      <rect class="n-info" x="314" y="34" width="76" height="40" rx="4" />
      <text class="t-sm t-mono t-on-info" x="352" y="54">−0,45</text>
      <rect class="n-info" x="396" y="34" width="76" height="40" rx="4" />
      <text class="t-sm t-mono t-on-info" x="434" y="54">−0,55</text>
      <text class="t-sm t-muted t-start" x="490" y="54">oyuncak model: d = 4</text>

      <rect class="n-accent" x="20" y="124" width="96" height="40" rx="6" />
      <text class="t-b t-on-accent t-mono" x="68" y="144">"Kedi"</text>
      <path class="l" d="M116 144 H146" marker-end="url(#lmc5-ah)" />
      <rect class="n-info" x="150" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="170" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="190" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="210" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="230" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="250" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="270" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="290" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="310" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="330" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="350" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="370" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="390" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="410" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="430" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="450" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="470" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="490" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="510" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="530" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="550" y="128" width="16" height="32" rx="2" />
      <rect class="n-info" x="570" y="128" width="16" height="32" rx="2" />
      <text class="t-lg t-muted" x="608" y="144">· · ·</text>
      <path class="l l-thin" d="M150 176 V184 H640 V176" />
      <text class="t-sm t-b" x="395" y="200">Llama 3 8B: d = 4.096 sayı</text>

      <text class="t-xs t-muted" x="360" y="232">aynı genişlik bütün bloklar boyunca korunur</text>
      <rect class="n" x="20" y="250" width="96" height="40" rx="6" />
      <text class="t-sm t-b" x="68" y="270">Gömme</text>
      <rect class="n" x="136" y="250" width="96" height="40" rx="6" />
      <text class="t-sm t-b" x="184" y="270">Blok 1</text>
      <rect class="n" x="252" y="250" width="96" height="40" rx="6" />
      <text class="t-sm t-b" x="300" y="270">Blok 2</text>
      <rect class="n" x="414" y="250" width="96" height="40" rx="6" />
      <text class="t-sm t-b" x="462" y="270">Blok 32</text>
      <rect class="n-tip" x="540" y="250" width="160" height="40" rx="6" />
      <text class="t-sm t-b t-on-tip" x="620" y="270">Çıktı başlığı</text>
      <text class="t-sm t-b t-muted" x="377" y="270">· · ·</text>
      <path class="l" d="M116 270 H132" marker-end="url(#lmc5-ah)" />
      <path class="l" d="M232 270 H248" marker-end="url(#lmc5-ah)" />
      <path class="l" d="M348 270 H358" />
      <path class="l" d="M396 270 H410" marker-end="url(#lmc5-ah)" />
      <path class="l" d="M510 270 H536" marker-end="url(#lmc5-ah)" />
      <text class="t-xs t-mono t-muted" x="68" y="306">4.096</text>
      <text class="t-xs t-mono t-muted" x="184" y="306">4.096</text>
      <text class="t-xs t-mono t-muted" x="300" y="306">4.096</text>
      <text class="t-xs t-mono t-muted" x="462" y="306">4.096</text>
      <text class="t-xs t-mono t-muted" x="620" y="306">128.256 skor</text>
    </svg>
  </DiagramFrame>
</template>
