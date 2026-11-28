<template>
  <DiagramFrame caption="Peng ve arkadaşlarının 2024 taramasındaki üç aşama. Graf tabanlı indeksleme hazır bir grafı alır ya da belgelerden bir graf kurar ve üzerine indeks kurar; kendi belgelerinizden kurulan grafta her düğüm ve kenar geldiği paragrafı hatırlamalıdır. Grafla yönlendirilen getirme, sorudaki varlıklardan başlayıp tek seferde ya da yinelemeli olarak düğümler, üçlüler, yollar ya da alt graflar seçer. Grafla zenginleştirilmiş üretim, seçilenleri metne çevirip bağlama koyar ve cevabı üretir.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="r08p-title r08p-desc">
      <title id="r08p-title">Graf tabanlı getirmenin üç aşaması</title>
      <desc id="r08p-desc">Soldan sağa üç kutu: graf tabanlı indeksleme, grafla yönlendirilen getirme ve grafla zenginleştirilmiş üretim; aralarında oklar var. Birinci kutuya alttan belgeler, ikinci kutuya alttan soru girer. Üçüncü kutudan aşağı doğru cevap çıkar.</desc>
      <defs>
        <marker id="r08p-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="20" width="200" height="130" rx="8" />
      <text class="t-xs t-on-info" x="120" y="40">Aşama 1</text>
      <text class="t-sm t-b t-on-info" x="120" y="60">Graf tabanlı indeksleme</text>
      <text class="t-xs t-on-info" x="120" y="86">hazır graf ya da metinden</text>
      <text class="t-xs t-on-info" x="120" y="104">graf, metin, vektör indeksi</text>
      <text class="t-xs t-on-info" x="120" y="122">her düğüme kaynak paragraf</text>

      <path class="l" d="M220 85 H231" marker-end="url(#r08p-ah)" />

      <rect class="n-warn" x="235" y="20" width="215" height="130" rx="8" />
      <text class="t-xs t-on-warn" x="342" y="40">Aşama 2</text>
      <text class="t-sm t-b t-on-warn" x="342" y="60">Grafla yönlendirilen getirme</text>
      <text class="t-xs t-on-warn" x="342" y="86">sorudan tohum düğümler</text>
      <text class="t-xs t-on-warn" x="342" y="104">tek sefer ya da yinelemeli</text>
      <text class="t-xs t-on-warn" x="342" y="122">düğüm, üçlü, yol, alt graf</text>

      <path class="l" d="M450 85 H461" marker-end="url(#r08p-ah)" />

      <rect class="n-tip" x="465" y="20" width="235" height="130" rx="8" />
      <text class="t-xs t-on-tip" x="582" y="40">Aşama 3</text>
      <text class="t-sm t-b t-on-tip" x="582" y="60">Grafla zenginleştirilmiş üretim</text>
      <text class="t-xs t-on-tip" x="582" y="86">grafı metne çevirme</text>
      <text class="t-xs t-on-tip" x="582" y="104">kaynak paragraflarla bağlam</text>
      <text class="t-xs t-on-tip" x="582" y="122">atıflı cevap</text>

      <rect class="n" x="70" y="186" width="100" height="32" rx="6" />
      <text class="t-sm t-b" x="120" y="202">Belgeler</text>
      <path class="l" d="M120 186 V154" marker-end="url(#r08p-ah)" />

      <rect class="n" x="292" y="186" width="100" height="32" rx="6" />
      <text class="t-sm t-b" x="342" y="202">Soru</text>
      <path class="l" d="M342 186 V154" marker-end="url(#r08p-ah)" />

      <path class="l" d="M582 150 V182" marker-end="url(#r08p-ah)" />
      <rect class="n" x="532" y="186" width="100" height="32" rx="6" />
      <text class="t-sm t-b" x="582" y="202">Cevap</text>
    </svg>
  </DiagramFrame>
</template>
