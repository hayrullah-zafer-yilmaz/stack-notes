<template>
  <DiagramFrame caption="One-hot kodlamada her sözcük kendi ekseninin ucundadır. Kedi, köpek ve araba noktaları eşkenar bir üçgenin köşeleri gibi durur: her çiftin uzaklığı √2, nokta çarpımı 0'dır. Kedinin köpeğe arabadan daha yakın olduğunu bu temsilde yazmanın yolu yoktur.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vca4-title vca4-desc">
      <title id="vca4-title">One-hot vektörler birbirine eşit uzaklıktadır</title>
      <desc id="vca4-desc">Üç eksenli bir koordinat sistemi: sağa kedi, yukarı köpek, sol aşağı araba ekseni. Her eksenin 1 noktasında bir sözcük noktası var. Üç nokta kesikli çizgilerle birleştirilmiş ve her kenarın üstünde kök iki yazıyor. Sağdaki kutuda üç vektör ve her çift için uzaklık kök iki, nokta çarpımı sıfır yazar.</desc>
      <defs>
        <marker id="vca4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-axis" d="M200 190 H420" marker-end="url(#vca4-ah)" />
      <path class="l-axis" d="M200 190 V24" marker-end="url(#vca4-ah)" />
      <path class="l-axis" d="M200 190 L86 270" marker-end="url(#vca4-ah)" />
      <text class="t-xs t-muted t-end" x="194" y="202">0</text>

      <path class="l-accent l-dash" d="M370 190 L200 56" />
      <path class="l-accent l-dash" d="M370 190 L113 251" />
      <path class="l-accent l-dash" d="M200 56 L113 251" />
      <text class="t-sm t-accent t-b" x="306" y="110">√2</text>
      <text class="t-sm t-accent t-b" x="250" y="236">√2</text>
      <text class="t-sm t-accent t-b" x="138" y="146">√2</text>

      <circle class="dot-accent" cx="370" cy="190" r="6" />
      <text class="t-sm t-b" x="378" y="210">kedi</text>
      <circle class="dot-accent" cx="200" cy="56" r="6" />
      <text class="t-sm t-b t-start" x="212" y="52">köpek</text>
      <circle class="dot-accent" cx="113" cy="251" r="6" />
      <text class="t-sm t-b t-end" x="102" y="244">araba</text>

      <rect class="n" x="450" y="40" width="250" height="210" rx="8" />
      <text class="t-sm t-b" x="575" y="62">Vektörler</text>
      <text class="t-sm t-mono t-start" x="470" y="90">kedi  = [1, 0, 0]</text>
      <text class="t-sm t-mono t-start" x="470" y="112">köpek = [0, 1, 0]</text>
      <text class="t-sm t-mono t-start" x="470" y="134">araba = [0, 0, 1]</text>
      <path class="l l-thin" d="M466 152 H684" />
      <text class="t-sm t-start" x="470" y="174">her çift için:</text>
      <text class="t-sm t-start" x="470" y="198">uzaklık = √2 ≈ 1,41</text>
      <text class="t-sm t-start" x="470" y="222">nokta çarpımı = 0</text>
    </svg>
  </DiagramFrame>
</template>
