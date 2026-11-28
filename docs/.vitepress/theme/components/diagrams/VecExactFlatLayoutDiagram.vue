<template>
  <DiagramFrame caption="Düz indeks vektörleri eklendikleri sırayla, uç uca ve sıkıştırmadan saklar. Her sayı 4 baytlık bir float32'dir; i numaralı vektör dizinin i × d konumundan başlar, bu yüzden kimliklerin ayrıca saklanmasına gerek yoktur. Bellek gereksinimi doğrudan N × d × 4 bayttır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="vcd5-title vcd5-desc">
      <title id="vcd5-title">Düz indeksin bellek düzeni</title>
      <desc id="vcd5-desc">Üstte uzun tek bir bellek şeridi: vektör 0'ın d sayısı, ardından vektör 1'in d sayısı, ardından vektör 2'nin d sayısı ve devamı. Her hücre 4 baytlık bir float32. Altında üç kutu: vektör başına d çarpı 4 bayt; eğitim adımı yok, ekleme sona yazmaktır; bir milyon tane 768 boyutlu vektör yaklaşık 3,07 GB.</desc>

      <text class="t-sm t-b" x="360" y="22">Tek bir düz dizi (float32, her hücre 4 bayt)</text>

      <rect class="n-accent" x="20" y="40" width="30" height="34" />
      <rect class="n-accent" x="50" y="40" width="30" height="34" />
      <rect class="n-accent" x="80" y="40" width="30" height="34" />
      <rect class="n-accent" x="110" y="40" width="30" height="34" />
      <text class="t-xs t-on-accent" x="155" y="57">…</text>
      <rect class="n-accent" x="170" y="40" width="30" height="34" />

      <rect class="n-info" x="200" y="40" width="30" height="34" />
      <rect class="n-info" x="230" y="40" width="30" height="34" />
      <rect class="n-info" x="260" y="40" width="30" height="34" />
      <rect class="n-info" x="290" y="40" width="30" height="34" />
      <text class="t-xs t-on-info" x="335" y="57">…</text>
      <rect class="n-info" x="350" y="40" width="30" height="34" />

      <rect class="n-tip" x="380" y="40" width="30" height="34" />
      <rect class="n-tip" x="410" y="40" width="30" height="34" />
      <rect class="n-tip" x="440" y="40" width="30" height="34" />
      <rect class="n-tip" x="470" y="40" width="30" height="34" />
      <text class="t-xs t-on-tip" x="515" y="57">…</text>
      <rect class="n-tip" x="530" y="40" width="30" height="34" />

      <text class="t-lg t-muted" x="600" y="57">…</text>
      <rect class="n" x="640" y="40" width="60" height="34" />
      <text class="t-xs t-mono" x="670" y="57">N−1</text>

      <path class="l l-thin" d="M20 84 V90 H200 V84" />
      <text class="t-xs t-accent" x="110" y="104">vektör 0: d sayı</text>
      <path class="l l-thin" d="M200 84 V90 H380 V84" />
      <text class="t-xs t-info" x="290" y="104">vektör 1: d sayı</text>
      <path class="l l-thin" d="M380 84 V90 H560 V84" />
      <text class="t-xs t-tip" x="470" y="104">vektör 2: d sayı</text>
      <text class="t-xs t-mono t-muted t-start" x="20" y="126">konum 0</text>
      <text class="t-xs t-mono t-muted" x="200" y="126">konum d</text>
      <text class="t-xs t-mono t-muted" x="380" y="126">konum 2 × d</text>

      <rect class="n" x="20" y="150" width="215" height="100" rx="8" />
      <text class="t-sm t-b" x="127" y="174">Vektör başına</text>
      <text class="t-lg t-mono" x="127" y="204">d × 4 bayt</text>
      <text class="t-xs t-muted" x="127" y="230">kimlik = sıra numarası</text>

      <rect class="n-tip" x="252" y="150" width="215" height="100" rx="8" />
      <text class="t-sm t-b t-on-tip" x="359" y="174">Eğitim yok</text>
      <text class="t-xs t-on-tip" x="359" y="202">ekleme: dizinin sonuna</text>
      <text class="t-xs t-on-tip" x="359" y="220">d sayı yazmak</text>

      <rect class="n-warn" x="485" y="150" width="215" height="100" rx="8" />
      <text class="t-sm t-b t-on-warn" x="592" y="174">Sıkıştırma yok</text>
      <text class="t-xs t-on-warn" x="592" y="202">1.000.000 × 768 × 4 bayt</text>
      <text class="t-xs t-b t-on-warn" x="592" y="222">≈ 3,07 GB</text>
    </svg>
  </DiagramFrame>
</template>
