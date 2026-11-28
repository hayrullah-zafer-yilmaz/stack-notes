<template>
  <DiagramFrame caption="Koleksiyon parçalara bölünür ve her parçada ayrı ayrı en iyi k bulunur. Gerçek en iyi k sonucun her biri bir parçanın yerel listesinde mutlaka yer aldığı için, yerel listeleri birleştirip yeniden en iyi k'yı seçmek tek parça aramayla aynı sonucu verir. Parça içindeki sıra numarası, parçanın başlangıç konumu eklenerek genel kimliğe çevrilir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="vcd6-title vcd6-desc">
      <title id="vcd6-title">Parçalı kesin arama ve sonuçların birleştirilmesi</title>
      <desc id="vcd6-desc">Solda 20.000 vektörlük koleksiyon dört bin vektörlük beş parçaya bölünmüş. Her parçadan bir yerel en iyi 5 kutusu çıkıyor. Beş yerel liste, toplam 25 aday olarak birleştirme kutusuna gidiyor ve oradan genel en iyi 5 çıkıyor. Altta bir not: genel kimlik eşittir başlangıç artı i.</desc>
      <defs>
        <marker id="vcd6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="100" y="20">Koleksiyon (N = 20.000)</text>
      <rect class="n" x="20" y="34" width="160" height="34" rx="5" />
      <text class="t-xs t-mono" x="100" y="51">parça 1: 0–3.999</text>
      <rect class="n" x="20" y="76" width="160" height="34" rx="5" />
      <text class="t-xs t-mono" x="100" y="93">parça 2: 4.000–7.999</text>
      <rect class="n" x="20" y="118" width="160" height="34" rx="5" />
      <text class="t-xs t-mono" x="100" y="135">parça 3: 8.000–11.999</text>
      <rect class="n" x="20" y="160" width="160" height="34" rx="5" />
      <text class="t-xs t-mono" x="100" y="177">parça 4: 12.000–15.999</text>
      <rect class="n" x="20" y="202" width="160" height="34" rx="5" />
      <text class="t-xs t-mono" x="100" y="219">parça 5: 16.000–19.999</text>

      <path class="l" d="M180 51 H238" marker-end="url(#vcd6-ah)" />
      <path class="l" d="M180 93 H238" marker-end="url(#vcd6-ah)" />
      <path class="l" d="M180 135 H238" marker-end="url(#vcd6-ah)" />
      <path class="l" d="M180 177 H238" marker-end="url(#vcd6-ah)" />
      <path class="l" d="M180 219 H238" marker-end="url(#vcd6-ah)" />

      <rect class="n-info" x="244" y="34" width="140" height="34" rx="5" />
      <text class="t-xs t-on-info" x="314" y="51">yerel en iyi 5</text>
      <rect class="n-info" x="244" y="76" width="140" height="34" rx="5" />
      <text class="t-xs t-on-info" x="314" y="93">yerel en iyi 5</text>
      <rect class="n-info" x="244" y="118" width="140" height="34" rx="5" />
      <text class="t-xs t-on-info" x="314" y="135">yerel en iyi 5</text>
      <rect class="n-info" x="244" y="160" width="140" height="34" rx="5" />
      <text class="t-xs t-on-info" x="314" y="177">yerel en iyi 5</text>
      <rect class="n-info" x="244" y="202" width="140" height="34" rx="5" />
      <text class="t-xs t-on-info" x="314" y="219">yerel en iyi 5</text>

      <path class="l" d="M384 51 H410 V135" />
      <path class="l" d="M384 93 H410" />
      <path class="l" d="M384 177 H410" />
      <path class="l" d="M384 219 H410 V135" />
      <path class="l" d="M384 135 H452" marker-end="url(#vcd6-ah)" />
      <text class="t-xs t-muted" x="432" y="124">25 aday</text>

      <rect class="n-strong" x="458" y="105" width="110" height="60" rx="8" />
      <text class="t-sm t-b" x="513" y="127">birleştir</text>
      <text class="t-xs t-mono" x="513" y="147">nlargest(5)</text>

      <path class="l" d="M568 135 H592" marker-end="url(#vcd6-ah)" />
      <rect class="n-accent" x="598" y="105" width="102" height="60" rx="8" />
      <text class="t-sm t-b t-on-accent" x="649" y="127">genel</text>
      <text class="t-sm t-b t-on-accent" x="649" y="145">en iyi 5</text>

      <rect class="n-warn" x="20" y="252" width="680" height="30" rx="6" />
      <text class="t-xs t-on-warn" x="360" y="267">genel kimlik = parçanın başlangıcı + parça içindeki sıra (baslangic + i)</text>
    </svg>
  </DiagramFrame>
</template>
