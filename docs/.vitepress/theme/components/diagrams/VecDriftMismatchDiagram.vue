<template>
  <DiagramFrame caption="Aynı v1 indeksi, iki farklı sorgu vektörü. Solda sorgu da v1 ile gömüldü ve doğru belgenin yanına düştü. Sağda sorgu v2 ile gömüldü: v2'nin koordinatları v1'inkilerle uyuşmadığı için sorgu rastgele bir yere düştü ve arama, hata vermeden, ilgisiz bir belgeyi en yakın sonuç olarak döndürdü. Sürüm denetimi bu durumu yakalayıp hata verir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcd16-title vcd16-desc">
      <title id="vcd16-title">Model sürümü uyuşmazlığında arama</title>
      <desc id="vcd16-desc">İki panel, ikisinde de aynı beş belge noktası: kargom gecikti, kargo takip, fatura göremiyorum, fatura adresi, şifre unuttum. Solda v1 ile gömülmüş sorgu kargo takip belgesinin yanında, benzerlik 0,924. Sağda v2 ile gömülmüş sorgu şifre belgesinin yanına düşmüş, benzerlik 0,149, yanlış sonuç. Altta bir kutu: indeks v1, sorgu v2 ise ValueError.</desc>

      <rect class="n-plain" x="20" y="14" width="320" height="210" rx="8" />
      <text class="t-sm t-b" x="180" y="34">İndeks v1 + sorgu v1</text>
      <circle class="dot" cx="80" cy="90" r="5" />
      <text class="t-xs t-start" x="89" y="90">kargom gecikti</text>
      <circle class="dot-accent" cx="110" cy="130" r="5" />
      <text class="t-xs t-start" x="119" y="134">kargo takip</text>
      <circle class="dot" cx="240" cy="80" r="5" />
      <text class="t-xs t-start" x="249" y="80">fatura</text>
      <circle class="dot" cx="250" cy="125" r="5" />
      <text class="t-xs t-start" x="259" y="125">fatura adresi</text>
      <circle class="dot" cx="170" cy="190" r="5" />
      <text class="t-xs t-start" x="179" y="190">şifre unuttum</text>
      <path class="l-tip" d="M96 146 L107 135" />
      <rect class="n-warn" x="84" y="146" width="12" height="12" rx="2" />
      <text class="t-xs t-b t-warn t-start" x="40" y="172">sorgu (v1)</text>
      <text class="t-xs t-b t-tip" x="180" y="210">doğru belge, benzerlik 0,924</text>

      <rect class="n-plain" x="380" y="14" width="320" height="210" rx="8" />
      <text class="t-sm t-b" x="540" y="34">İndeks v1 + sorgu v2</text>
      <circle class="dot" cx="440" cy="90" r="5" />
      <text class="t-xs t-start" x="449" y="90">kargom gecikti</text>
      <circle class="dot" cx="470" cy="130" r="5" />
      <text class="t-xs t-start" x="479" y="134">kargo takip</text>
      <circle class="dot" cx="600" cy="80" r="5" />
      <text class="t-xs t-start" x="609" y="80">fatura</text>
      <circle class="dot" cx="610" cy="125" r="5" />
      <text class="t-xs t-start" x="619" y="125">fatura adresi</text>
      <circle class="dot-accent" cx="530" cy="190" r="5" />
      <text class="t-xs t-start" x="539" y="190">şifre unuttum</text>
      <path class="l-danger l-dash" d="M492 176 L524 188" />
      <rect class="n-danger" x="480" y="166" width="12" height="12" rx="2" />
      <text class="t-xs t-b t-danger t-end" x="474" y="172">sorgu (v2)</text>
      <text class="t-xs t-b t-danger" x="540" y="210">ilgisiz belge, benzerlik 0,149</text>

      <rect class="n-danger" x="20" y="240" width="680" height="46" rx="8" />
      <text class="t-xs t-b t-on-danger" x="360" y="256">Sürüm denetimi olmadan arama hata vermez, yalnızca yanlış sonuç döndürür</text>
      <text class="t-xs t-mono t-on-danger" x="360" y="274">indeks v1, sorgu v2 → ValueError</text>
    </svg>
  </DiagramFrame>
</template>
