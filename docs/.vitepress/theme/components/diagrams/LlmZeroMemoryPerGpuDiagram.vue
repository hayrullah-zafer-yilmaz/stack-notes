<template>
  <DiagramFrame caption="7 milyar parametreli bir modeli 8 GPU ile karma hassasiyetli Adam kullanarak eğitirken GPU başına düşen model durumu belleği (aktivasyonlar hariç). Kesikli çizgi 80 GB'lık bir GPU'nun sınırıdır. Klasik veri paralelliği bu sınırı aşar; ZeRO'nun üç aşaması da altında kalır. En büyük kazanç, optimize edici durumunun paylaştırıldığı ilk aşamadan gelir.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="lmp2-title lmp2-desc">
      <title id="lmp2-title">7B model, 8 GPU: ZeRO aşamalarına göre GPU başına bellek</title>
      <desc id="lmp2-desc">Dört yatay yığılmış çubuk. Veri paralelliği 112 GB, ZeRO-1 38,5 GB, ZeRO-2 26,25 GB, ZeRO-3 14 GB. Her çubuk parametre, gradyan ve optimize edici durumu parçalarından oluşur. 80 GB'ta dikey kesikli bir sınır çizgisi vardır; yalnızca veri paralelliği çubuğu bu çizgiyi geçer.</desc>

      <path class="l-danger l-dash" d="M494 40 V262" />
      <text class="t-xs t-danger" x="494" y="28">80 GB: tek bir GPU'nun belleği</text>

      <text class="t-b t-start" x="20" y="65">Veri paralelliği</text>
      <rect class="n-accent" x="180" y="50" width="55" height="30" />
      <rect class="n-info" x="235" y="50" width="55" height="30" />
      <rect class="n-tip" x="290" y="50" width="330" height="30" />
      <text class="t-sm t-b t-start" x="628" y="65">112 GB</text>

      <text class="t-b t-start" x="20" y="121">ZeRO-1</text>
      <rect class="n-accent" x="180" y="106" width="55" height="30" />
      <rect class="n-info" x="235" y="106" width="55" height="30" />
      <rect class="n-tip" x="290" y="106" width="41" height="30" />
      <text class="t-sm t-b t-start" x="339" y="121">38,5 GB</text>

      <text class="t-b t-start" x="20" y="177">ZeRO-2</text>
      <rect class="n-accent" x="180" y="162" width="55" height="30" />
      <rect class="n-info" x="235" y="162" width="7" height="30" />
      <rect class="n-tip" x="242" y="162" width="41" height="30" />
      <text class="t-sm t-b t-start" x="291" y="177">26,25 GB</text>

      <text class="t-b t-start" x="20" y="233">ZeRO-3</text>
      <rect class="n-accent" x="180" y="218" width="7" height="30" />
      <rect class="n-info" x="187" y="218" width="7" height="30" />
      <rect class="n-tip" x="194" y="218" width="41" height="30" />
      <text class="t-sm t-b t-start" x="243" y="233">14 GB</text>

      <rect class="n-accent" x="20" y="280" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="40" y="286">16 bit parametreler</text>
      <rect class="n-info" x="200" y="280" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="220" y="286">16 bit gradyanlar</text>
      <rect class="n-tip" x="370" y="280" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="390" y="286">optimize edici durumu (FP32 kopya ve iki moment)</text>
    </svg>
  </DiagramFrame>
</template>
