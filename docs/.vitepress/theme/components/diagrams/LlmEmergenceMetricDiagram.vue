<template>
  <DiagramFrame caption="Aynı oyuncak model ailesi, iki farklı ölçüt. Solda tek bir token'ın doğru olma olasılığı model büyüdükçe yavaş ve düzgün biçimde artar. Sağda 10 haneli bir cevabın tamamen doğru olma oranı (tam eşleşme) gösterilir: bu oran tek token olasılığının 10. kuvvetidir. Küçük modellerde sıfıra yapışık durur, sonra birden yükseliyormuş gibi görünür. Değerler bu sayfadaki Python örneğinden gelir; gerçek bir modele ait değildir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="lmd7-title lmd7-desc">
      <title id="lmd7-title">Düzgün artan token doğruluğu ve sıçrıyormuş gibi görünen tam eşleşme</title>
      <desc id="lmd7-desc">İki panel. Yatay eksenler 10 üzeri 8'den 10 üzeri 13'e kadar parametre sayısını logaritmik ölçekte gösterir. Sol panelde token doğruluğu yüzde 14'ten yüzde 94'e düzgün bir eğriyle yükselir. Sağ panelde tam eşleşme 10 üzeri 10 parametreye kadar sıfıra yakın kalır, sonra hızla yükselerek yüzde 53'e çıkar.</desc>

      <text class="t-sm t-b" x="190" y="16">Token doğruluğu (sürekli ölçüt)</text>
      <path class="l l-thin l-dash" d="M60 135 H330" />
      <path class="l-axis" d="M60 36 V230 H330" />
      <path class="l-accent" d="M60.0 204.2 L65.2 200.5 L70.4 196.6 L75.6 192.5 L80.8 188.2 L86.0 183.7 L91.2 179.2 L96.4 174.5 L101.6 169.7 L106.8 164.9 L112.0 160.1 L117.2 155.3 L122.4 150.5 L127.6 145.7 L132.8 141.0 L138.0 136.4 L143.2 131.9 L148.4 127.4 L153.6 123.1 L158.8 118.9 L164.0 114.9 L169.2 111.0 L174.4 107.2 L179.6 103.6 L184.8 100.1 L190.0 96.8 L195.2 93.6 L200.4 90.5 L205.6 87.6 L210.8 84.8 L216.0 82.2 L221.2 79.7 L226.4 77.3 L231.6 75.1 L236.8 73.0 L242.0 71.0 L247.2 69.1 L252.4 67.3 L257.6 65.6 L262.8 64.0 L268.0 62.5 L273.2 61.1 L278.4 59.7 L283.6 58.5 L288.8 57.3 L294.0 56.2 L299.2 55.2 L304.4 54.2 L309.6 53.3 L314.8 52.4 L320.0 51.6" />
      <text class="t-xs t-muted t-end" x="52" y="40">%100</text>
      <text class="t-xs t-muted t-end" x="52" y="135">%50</text>
      <text class="t-xs t-muted t-end" x="52" y="230">%0</text>
      <text class="t-xs t-muted" x="60" y="246">10⁸</text>
      <text class="t-xs t-muted" x="164" y="246">10¹⁰</text>
      <text class="t-xs t-muted" x="268" y="246">10¹²</text>
      <text class="t-sm t-muted" x="195" y="270">parametre sayısı</text>

      <text class="t-sm t-b" x="550" y="16">Tam eşleşme, 10 hane (sıçrayan ölçüt)</text>
      <path class="l l-thin l-dash" d="M420 135 H690" />
      <path class="l-axis" d="M420 36 V230 H690" />
      <path class="l-warn" d="M420.0 230.0 L425.2 230.0 L430.4 230.0 L435.6 230.0 L440.8 230.0 L446.0 230.0 L451.2 230.0 L456.4 230.0 L461.6 230.0 L466.8 230.0 L472.0 230.0 L477.2 230.0 L482.4 230.0 L487.6 229.9 L492.8 229.9 L498.0 229.8 L503.2 229.7 L508.4 229.6 L513.6 229.4 L518.8 229.1 L524.0 228.7 L529.2 228.2 L534.4 227.6 L539.6 226.8 L544.8 225.8 L550.0 224.5 L555.2 223.1 L560.4 221.4 L565.6 219.4 L570.8 217.1 L576.0 214.6 L581.2 211.8 L586.4 208.7 L591.6 205.3 L596.8 201.7 L602.0 197.9 L607.2 193.9 L612.4 189.6 L617.6 185.2 L622.8 180.7 L628.0 176.0 L633.2 171.3 L638.4 166.5 L643.6 161.7 L648.8 156.9 L654.0 152.1 L659.2 147.3 L664.4 142.6 L669.6 137.9 L674.8 133.4 L680.0 128.9" />
      <text class="t-xs t-warn t-start" x="436" y="214">sıfıra yapışık</text>
      <text class="t-xs t-warn t-end" x="640" y="118">birden yükseliş?</text>
      <text class="t-xs t-muted t-end" x="412" y="40">%100</text>
      <text class="t-xs t-muted t-end" x="412" y="135">%50</text>
      <text class="t-xs t-muted t-end" x="412" y="230">%0</text>
      <text class="t-xs t-muted" x="420" y="246">10⁸</text>
      <text class="t-xs t-muted" x="524" y="246">10¹⁰</text>
      <text class="t-xs t-muted" x="628" y="246">10¹²</text>
      <text class="t-sm t-muted" x="555" y="270">parametre sayısı</text>
    </svg>
  </DiagramFrame>
</template>
