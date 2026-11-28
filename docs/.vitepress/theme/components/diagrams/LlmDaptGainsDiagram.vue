<template>
  <DiagramFrame caption="Gururangan ve arkadaşlarının (2020) sonuçlarından dört görev. Çubuklar, hazır RoBERTa modeline göre F1 puanındaki farkı gösterir. Görevin kendi alanında yapılan DAPT her görevde aynı ya da daha iyi sonuç verir. İlgisiz bir alanda yapılan ek eğitim (¬DAPT) çoğu görevde sonucu kötüleştirir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lmm7-title lmm7-desc">
      <title id="lmm7-title">DAPT ve ilgisiz alanla ek eğitimin etkisi</title>
      <desc id="lmm7-desc">Dört görev için yatay çubuklar, sıfır çizgisinin iki yanına uzanır. ChemProt: DAPT +2.3, ilgisiz alan −2.5. ACL-ARC: DAPT +12.4, ilgisiz alan +3.4. HyperPartisan: DAPT +1.6, ilgisiz alan −10.2. IMDB: DAPT +0.4, ilgisiz alan −0.9.</desc>

      <rect class="n-tip" x="20" y="20" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="40" y="27">DAPT: görevin kendi alanı</text>
      <rect class="n-danger" x="230" y="20" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="250" y="27">¬DAPT: ilgisiz bir alan</text>

      <path class="l-axis" d="M400 50 V268" />
      <text class="t-xs t-muted" x="400" y="284">0 = hazır RoBERTa · çubuk: F1 puanı farkı</text>
      <text class="t-sm t-b t-start" x="20" y="80">ChemProt</text>
      <rect class="n-tip" x="400" y="60" width="46" height="18" rx="2" />
      <text class="t-xs t-b t-tip t-start" x="452" y="69">+2.3</text>
      <rect class="n-danger" x="350" y="82" width="50" height="18" rx="2" />
      <text class="t-xs t-b t-danger t-end" x="344" y="91">−2.5</text>
      <text class="t-sm t-b t-start" x="20" y="134">ACL-ARC</text>
      <rect class="n-tip" x="400" y="114" width="248" height="18" rx="2" />
      <text class="t-xs t-b t-tip t-start" x="654" y="123">+12.4</text>
      <rect class="n-danger" x="400" y="136" width="68" height="18" rx="2" />
      <text class="t-xs t-b t-danger t-start" x="474" y="145">+3.4</text>
      <text class="t-sm t-b t-start" x="20" y="188">HyperPartisan</text>
      <rect class="n-tip" x="400" y="168" width="32" height="18" rx="2" />
      <text class="t-xs t-b t-tip t-start" x="438" y="177">+1.6</text>
      <rect class="n-danger" x="196" y="190" width="204" height="18" rx="2" />
      <text class="t-xs t-b t-danger t-end" x="190" y="199">−10.2</text>
      <text class="t-sm t-b t-start" x="20" y="242">IMDB</text>
      <rect class="n-tip" x="400" y="222" width="8" height="18" rx="2" />
      <text class="t-xs t-b t-tip t-start" x="414" y="231">+0.4</text>
      <rect class="n-danger" x="382" y="244" width="18" height="18" rx="2" />
      <text class="t-xs t-b t-danger t-end" x="376" y="253">−0.9</text>
    </svg>
  </DiagramFrame>
</template>
