<template>
  <DiagramFrame caption="İade süresi kaç gün sorgusu için modelin ilk üç sonucu ve üç ölçünün hesabı. İlgili belgeler b5 ve b9 (ilgililik 2) ile b2'dir (ilgililik 1). Her sıranın katkısı log2(sıra + 1) ile bölünerek azalır. recall@3 kaç ilgili belgenin ilk üçe girdiğine, karşılıklı sıra ilk ilgili belgenin yerine, nDCG@3 ise en ilgililerin ne kadar üstte olduğuna bakar.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="vcd19-title vcd19-desc">
      <title id="vcd19-title">Bir sıralı sonuç listesinde recall@3, karşılıklı sıra ve nDCG@3</title>
      <desc id="vcd19-desc">Solda üç satırlık bir sonuç listesi: 1. sırada b9 ilgililik 2, 2. sırada b1 ilgililik 0, 3. sırada b5 ilgililik 2. Her satırın yanında bölen ve katkı: 2 bölü 1 eşittir 2; 0 bölü 1,585 eşittir 0; 2 bölü 2 eşittir 1. Liste dışında kalan ilgili belge b2. Sağda üç kutu: recall@3 eşittir 2 bölü 3; karşılıklı sıra 1; DCG 3, ideal DCG 3,762, nDCG@3 yaklaşık 0,797.</desc>

      <text class="t-sm t-b t-start" x="20" y="22">Model A: ilk 3 sonuç</text>
      <text class="t-xs t-muted" x="44" y="46">sıra</text>
      <text class="t-xs t-muted" x="120" y="46">belge</text>
      <text class="t-xs t-muted" x="200" y="46">ilgililik</text>
      <text class="t-xs t-muted" x="300" y="46">katkı</text>

      <rect class="n-tip" x="20" y="58" width="370" height="40" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="44" y="78">1</text>
      <text class="t-sm t-mono t-b t-on-tip" x="120" y="78">b9</text>
      <text class="t-sm t-mono t-on-tip" x="200" y="78">2</text>
      <text class="t-xs t-mono t-on-tip" x="300" y="78">2 / log2(2) = 2</text>

      <rect class="n" x="20" y="106" width="370" height="40" rx="6" />
      <text class="t-sm t-mono" x="44" y="126">2</text>
      <text class="t-sm t-mono" x="120" y="126">b1</text>
      <text class="t-sm t-mono" x="200" y="126">0</text>
      <text class="t-xs t-mono" x="300" y="126">0 / 1,585 = 0</text>

      <rect class="n-tip" x="20" y="154" width="370" height="40" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="44" y="174">3</text>
      <text class="t-sm t-mono t-b t-on-tip" x="120" y="174">b5</text>
      <text class="t-sm t-mono t-on-tip" x="200" y="174">2</text>
      <text class="t-xs t-mono t-on-tip" x="300" y="174">2 / log2(4) = 1</text>

      <rect class="n-ghost" x="20" y="210" width="370" height="40" rx="6" />
      <text class="t-xs t-muted" x="205" y="230">ilk 3'e giremeyen ilgili belge: b2 (ilgililik 1)</text>

      <rect class="n" x="420" y="20" width="280" height="64" rx="8" />
      <text class="t-sm t-b" x="560" y="42">recall@3</text>
      <text class="t-xs t-mono" x="560" y="66">3 ilgiliden 2'si ilk 3'te = 2/3</text>

      <rect class="n" x="420" y="96" width="280" height="64" rx="8" />
      <text class="t-sm t-b" x="560" y="118">karşılıklı sıra</text>
      <text class="t-xs t-mono" x="560" y="142">ilk ilgili 1. sırada → 1/1 = 1</text>

      <rect class="n-accent" x="420" y="172" width="280" height="96" rx="8" />
      <text class="t-sm t-b t-on-accent" x="560" y="194">nDCG@3</text>
      <text class="t-xs t-mono t-on-accent" x="560" y="218">DCG = 2 + 0 + 1 = 3</text>
      <text class="t-xs t-mono t-on-accent" x="560" y="236">ideal (2, 2, 1) = 3,762</text>
      <text class="t-xs t-mono t-b t-on-accent" x="560" y="254">3 / 3,762 ≈ 0,797</text>
    </svg>
  </DiagramFrame>
</template>
