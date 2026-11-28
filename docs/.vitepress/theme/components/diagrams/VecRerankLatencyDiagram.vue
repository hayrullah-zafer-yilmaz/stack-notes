<template>
  <DiagramFrame caption="Varsayımsal sayılarla bir gecikme bütçesi: ilk aşama 40 ms, yeniden sıralayıcı aday başına 1,5 ms ve 32'lik her batch için 4 ms ek yük. 300 ms'lik bütçeye 100 aday sığar, 200 aday sığmaz. Gerçek sayılar modele, donanıma ve metin uzunluğuna göre çok değişir; yöntem aynıdır: kendi sisteminizde ölçün, sonra aday sayısını bütçeye göre seçin.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="vcf12-title vcf12-desc">
      <title id="vcf12-title">Aday sayısına göre yeniden sıralama gecikmesi</title>
      <desc id="vcf12-desc">Dört yatay yığılmış çubuk: 20, 50, 100 ve 200 aday. Her çubukta 40 milisaniyelik ilk aşama parçası ve yeniden sıralama parçası var. Toplamlar 74, 123, 206 ve 368 milisaniyedir. 300 milisaniyede dikey kesikli bir bütçe çizgisi var; yalnızca 200 adaylık çubuk onu aşar.</desc>
      <path class="l-axis" d="M160 200 H680" />
      <path class="l l-thin" d="M160 200 V206" />
      <text class="t-xs t-muted" x="160" y="218">0</text>
      <path class="l l-thin" d="M290 200 V206" />
      <text class="t-xs t-muted" x="290" y="218">100</text>
      <path class="l l-thin" d="M420 200 V206" />
      <text class="t-xs t-muted" x="420" y="218">200</text>
      <path class="l l-thin" d="M550 200 V206" />
      <text class="t-xs t-muted" x="550" y="218">300</text>
      <path class="l l-thin" d="M680 200 V206" />
      <text class="t-xs t-muted" x="680" y="218">400</text>
      <text class="t-xs t-muted" x="420" y="236">gecikme (ms)</text>
      <text class="t-sm t-end" x="148" y="43">20 aday</text>
      <rect class="n-info" x="160" y="30" width="52" height="26" rx="3" />
      <rect class="n-accent" x="212" y="30" width="44.2" height="26" rx="3" />
      <text class="t-xs t-b t-start" x="262.2" y="43">74 ms</text>
      <text class="t-sm t-end" x="148" y="85">50 aday</text>
      <rect class="n-info" x="160" y="72" width="52" height="26" rx="3" />
      <rect class="n-accent" x="212" y="72" width="107.9" height="26" rx="3" />
      <text class="t-xs t-b t-start" x="325.9" y="85">123 ms</text>
      <text class="t-sm t-end" x="148" y="127">100 aday</text>
      <rect class="n-info" x="160" y="114" width="52" height="26" rx="3" />
      <rect class="n-accent" x="212" y="114" width="215.8" height="26" rx="3" />
      <text class="t-xs t-b t-start" x="433.8" y="127">206 ms</text>
      <text class="t-sm t-end" x="148" y="169">200 aday</text>
      <rect class="n-info" x="160" y="156" width="52" height="26" rx="3" />
      <rect class="n-danger" x="212" y="156" width="426.4" height="26" rx="3" />
      <text class="t-xs t-b t-start t-danger" x="644.4" y="169">368 ms</text>
      <path class="l-warn l-dash" d="M550 18 V200" />
      <text class="t-xs t-warn" x="550" y="10">bütçe: 300 ms</text>
      <rect class="n-info" x="20" y="226" width="12" height="12" rx="2" />
      <text class="t-xs t-start" x="38" y="232">ilk aşama</text>
      <rect class="n-accent" x="110" y="226" width="12" height="12" rx="2" />
      <text class="t-xs t-start" x="128" y="232">yeniden sıralama</text>
    </svg>
  </DiagramFrame>
</template>
