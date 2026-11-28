<template>
  <DiagramFrame caption="Eğitime kaldığı yerden devam etmeye yetecek bir kontrol noktasının içeriği ve 7 milyar parametreli bir model için yaklaşık boyutu. Hesap, karma hassasiyetli Adam eğitiminin yaygın düzenini varsayar: BF16 ağırlıklar (2 bayt), FP32 ana kopya (4 bayt), Adam'ın iki FP32 durumu (4 + 4 bayt). Gerçek boyut, kullanılan çerçeveye ve neyin kaydedildiğine göre değişir.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="lmq5-title lmq5-desc">
      <title id="lmq5-title">Bir eğitim kontrol noktasının içindekiler ve boyutu</title>
      <desc id="lmq5-desc">Solda kesikli bir kutu kontrol noktasını temsil eder ve içinde beş satır vardır: model ağırlıkları, optimize edici durumu, adım sayacı ve öğrenme oranı planı, RNG durumu, veri konumu. Sağda iki yatay çubuk vardır. Üstteki tam kontrol noktası çubuğu 98 GB'tır ve 14 GB ağırlık, 28 GB ana kopya, 28 GB Adam m ve 28 GB Adam v parçalarından oluşur. Alttaki yalnızca ağırlık çubuğu 14 GB'tır.</desc>

      <rect class="n-ghost" x="20" y="16" width="320" height="312" rx="8" />
      <text class="t-b" x="180" y="38">Kontrol noktası: adım 10 000</text>

      <rect class="n-accent" x="34" y="58" width="292" height="46" rx="6" />
      <text class="t-sm t-b t-on-accent" x="180" y="74">Model ağırlıkları</text>
      <text class="t-xs t-on-accent" x="180" y="92">BF16, parametre başına 2 bayt</text>

      <rect class="n-info" x="34" y="112" width="292" height="46" rx="6" />
      <text class="t-sm t-b t-on-info" x="180" y="128">Optimize edici durumu</text>
      <text class="t-xs t-on-info" x="180" y="146">FP32 ana kopya + Adam m ve v: 12 bayt</text>

      <rect class="n" x="34" y="166" width="292" height="46" rx="6" />
      <text class="t-sm t-b" x="180" y="182">Adım sayacı ve oran planı</text>
      <text class="t-xs t-muted" x="180" y="200">kaçıncı adımdayız, oran şu an kaç</text>

      <rect class="n" x="34" y="220" width="292" height="46" rx="6" />
      <text class="t-sm t-b" x="180" y="236">RNG durumu</text>
      <text class="t-xs t-muted" x="180" y="254">rastgele sayı üreticilerinin iç durumu</text>

      <rect class="n" x="34" y="274" width="292" height="46" rx="6" />
      <text class="t-sm t-b" x="180" y="290">Veri konumu</text>
      <text class="t-xs t-muted" x="180" y="308">hangi parçanın kaçıncı örneğindeyiz</text>

      <text class="t-sm t-b t-start" x="370" y="60">Eğitime devam için tam kayıt: 98 GB</text>
      <rect class="n-accent" x="370" y="76" width="43" height="40" />
      <text class="t-xs t-on-accent" x="391" y="96">14</text>
      <rect class="n-info" x="413" y="76" width="86" height="40" />
      <text class="t-xs t-on-info" x="456" y="89">ana kopya</text>
      <text class="t-xs t-on-info" x="456" y="104">28 GB</text>
      <rect class="n-info" x="499" y="76" width="86" height="40" />
      <text class="t-xs t-on-info" x="542" y="89">Adam m</text>
      <text class="t-xs t-on-info" x="542" y="104">28 GB</text>
      <rect class="n-info" x="585" y="76" width="86" height="40" />
      <text class="t-xs t-on-info" x="628" y="89">Adam v</text>
      <text class="t-xs t-on-info" x="628" y="104">28 GB</text>
      <text class="t-xs t-muted t-start" x="370" y="134">parametre başına 14 bayt × 7 milyar</text>

      <text class="t-sm t-b t-start" x="370" y="186">Yalnızca ağırlık (çıkarım için): 14 GB</text>
      <rect class="n-accent" x="370" y="202" width="43" height="40" />
      <text class="t-xs t-on-accent" x="391" y="222">14</text>
      <text class="t-xs t-muted t-start" x="424" y="222">parametre başına 2 bayt</text>

      <rect class="n-warn" x="370" y="268" width="330" height="52" rx="6" />
      <text class="t-sm t-b t-on-warn" x="535" y="286">Optimize edici durumu ağırlığın 6 katı</text>
      <text class="t-xs t-on-warn" x="535" y="304">yalnızca ağırlık kaydı eğitime devam ettirmez</text>
    </svg>
  </DiagramFrame>
</template>
