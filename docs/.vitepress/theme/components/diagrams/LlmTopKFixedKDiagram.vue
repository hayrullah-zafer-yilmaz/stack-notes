<template>
  <DiagramFrame caption="Sabit k'nin iki yüzü. Solda model cevaptan neredeyse emindir; k = 3 yine de iki yanlış şehri listede tutar. Sağda sekiz kahvaltılığın yedisi birbirine yakın olasılıktadır; k = 3 bunların dördünü atar. Yumurta, simit ile aynı olasılıkta olduğu halde yalnızca listede sonra geldiği için elenir. Logitler örnek amaçlıdır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="lmg8-title lmg8-desc">
      <title id="lmg8-title">Sabit k değerinin sivri ve düz dağılımlardaki etkisi</title>
      <desc id="lmg8-desc">Sol panelde başkent sorusu: Ankara 0.984, İstanbul 0.011, İzmir 0.002 ve diğerleri daha küçük; k = 3 çizgisi İzmir'in altındadır. Sağ panelde kahvaltı cümlesi: peynir 0.177, zeytin 0.160, simit 0.145, yumurta 0.145, menemen 0.131, bal 0.119, domates 0.119, kaya 0.003; k = 3 çizgisi simit'in altındadır.</desc>
      <text class="t-sm t-b t-start" x="20" y="24">Sivri: “Türkiye'nin başkenti …”</text>
      <text class="t-xs t-end" x="90" y="52">Ankara</text>
      <rect class="n-info" x="98" y="45.5" width="216.4" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="320.4" y="52">0.984</text>
      <text class="t-xs t-end" x="90" y="72">İstanbul</text>
      <rect class="n-info" x="98" y="65.5" width="2.4" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="106.4" y="72">0.011</text>
      <text class="t-xs t-end" x="90" y="92">İzmir</text>
      <rect class="n-info" x="98" y="85.5" width="1" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="105" y="92">0.002</text>
      <text class="t-xs t-end" x="90" y="112">Bursa</text>
      <rect class="n-strong" x="98" y="105.5" width="1" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="105" y="112">0.001</text>
      <text class="t-xs t-end" x="90" y="132">Konya</text>
      <rect class="n-strong" x="98" y="125.5" width="1" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="105" y="132">0.001</text>
      <text class="t-xs t-end" x="90" y="152">Paris</text>
      <rect class="n-strong" x="98" y="145.5" width="1" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="105" y="152">&lt;0.001</text>
      <text class="t-xs t-end" x="90" y="172">elma</text>
      <rect class="n-strong" x="98" y="165.5" width="1" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="105" y="172">&lt;0.001</text>
      <text class="t-xs t-end" x="90" y="192">mavi</text>
      <rect class="n-strong" x="98" y="185.5" width="1" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="105" y="192">&lt;0.001</text>
      <path class="l-axis" d="M98 40 V204" />
      <text class="t-sm t-b t-start" x="380" y="24">Düz: “Kahvaltıda … yedim”</text>
      <text class="t-xs t-end" x="450" y="52">peynir</text>
      <rect class="n-info" x="458" y="45.5" width="39" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="503" y="52">0.177</text>
      <text class="t-xs t-end" x="450" y="72">zeytin</text>
      <rect class="n-info" x="458" y="65.5" width="35.3" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="499.3" y="72">0.160</text>
      <text class="t-xs t-end" x="450" y="92">simit</text>
      <rect class="n-info" x="458" y="85.5" width="31.9" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="495.9" y="92">0.145</text>
      <text class="t-xs t-end" x="450" y="112">yumurta</text>
      <rect class="n-strong" x="458" y="105.5" width="31.9" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="495.9" y="112">0.145</text>
      <text class="t-xs t-end" x="450" y="132">menemen</text>
      <rect class="n-strong" x="458" y="125.5" width="28.9" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="492.9" y="132">0.131</text>
      <text class="t-xs t-end" x="450" y="152">bal</text>
      <rect class="n-strong" x="458" y="145.5" width="26.2" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="490.2" y="152">0.119</text>
      <text class="t-xs t-end" x="450" y="172">domates</text>
      <rect class="n-strong" x="458" y="165.5" width="26.2" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="490.2" y="172">0.119</text>
      <text class="t-xs t-end" x="450" y="192">kaya</text>
      <rect class="n-strong" x="458" y="185.5" width="1" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="465" y="192">0.003</text>
      <path class="l-axis" d="M458 40 V204" />
      <path class="l-warn l-dash" d="M70 102 H340" />
      <path class="l-warn l-dash" d="M430 102 H700" />
      <text class="t-xs t-b t-warn t-end" x="340" y="94">k = 3</text>
      <text class="t-xs t-b t-warn t-end" x="700" y="94">k = 3</text>
      <rect class="n-warn" x="20" y="212" width="330" height="46" rx="6" />
      <text class="t-xs t-b t-on-warn" x="185" y="228">İki yanlış cevap içeride kalır:</text>
      <text class="t-xs t-on-warn" x="185" y="245">İstanbul ve İzmir hala seçilebilir.</text>
      <rect class="n-warn" x="380" y="212" width="330" height="46" rx="6" />
      <text class="t-xs t-b t-on-warn" x="545" y="228">Dört iyi seçenek dışarıda kalır:</text>
      <text class="t-xs t-on-warn" x="545" y="245">yumurta, menemen, bal, domates.</text>
    </svg>
  </DiagramFrame>
</template>
