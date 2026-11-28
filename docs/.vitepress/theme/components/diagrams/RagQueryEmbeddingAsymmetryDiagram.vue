<template>
  <DiagramFrame caption="Asimetrik getirmenin iki yarısı. Parçalar indeksleme sırasında bir kez, belge kalıbıyla vektöre çevrilir. Soru ise her istekte, sorgu kalıbıyla ve aynı modelin aynı sürümüyle vektöre çevrilir ve indeksteki vektörlerle karşılaştırılır. Kalıp ya da model iki tarafta farklıysa hata çıkmaz; yalnızca sonuçlar sessizce kötüleşir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r02i-title r02i-desc">
      <title id="r02i-title">Sorgu tarafı ve belge tarafı</title>
      <desc id="r02i-desc">Üst sırada indeksleme: parça, passage önekli belge kalıbı, gömme modeli ve indeks. Alt sırada sorgu anı: soru, query önekli sorgu kalıbı, aynı gömme modeli ve en yakın k parça. İki model kutusu arasında kesik bir çizgi aynı model ve sürüm olması gerektiğini söyler. İndeksten aşağı inen bir ok, sorgu vektörünün indekste arandığını gösterir.</desc>
      <defs>
        <marker id="r02i-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-muted t-start" x="10" y="22">İndeksleme: her parça için bir kez</text>

      <rect class="n" x="10" y="36" width="110" height="52" rx="8" />
      <text class="t-sm t-b" x="65" y="54">Parça</text>
      <text class="t-xs t-muted" x="65" y="72">uzun, açıklayıcı</text>
      <path class="l" d="M120 62 H146" marker-end="url(#r02i-ah)" />

      <rect class="n-plain" x="150" y="36" width="150" height="52" rx="8" />
      <text class="t-xs t-b" x="225" y="54">belge kalıbı</text>
      <text class="t-xs t-mono" x="225" y="72">"passage: " + parça</text>
      <path class="l" d="M300 62 H326" marker-end="url(#r02i-ah)" />

      <rect class="n-accent" x="330" y="36" width="130" height="52" rx="8" />
      <text class="t-sm t-b t-on-accent" x="395" y="54">Gömme modeli</text>
      <text class="t-xs t-on-accent" x="395" y="72">ad ve sürüm</text>
      <path class="l" d="M460 62 H596" marker-end="url(#r02i-ah)" />
      <text class="t-xs t-muted" x="528" y="52">belge vektörü</text>

      <rect class="n" x="600" y="36" width="110" height="52" rx="8" />
      <text class="t-sm t-b" x="655" y="54">İndeks</text>
      <text class="t-xs t-muted" x="655" y="72">vektörler</text>

      <path class="l l-dash" d="M395 88 V160" />
      <text class="t-xs t-b t-warn t-start" x="404" y="124">aynı model ve sürüm olmalı</text>

      <path class="l" d="M655 88 V160" marker-end="url(#r02i-ah)" />
      <text class="t-xs t-muted t-start" x="662" y="124">ara</text>

      <text class="t-xs t-b t-muted t-start" x="10" y="150">Sorgu anı: her istekte</text>

      <rect class="n" x="10" y="164" width="110" height="52" rx="8" />
      <text class="t-sm t-b" x="65" y="182">Soru</text>
      <text class="t-xs t-muted" x="65" y="200">kısa, soru biçimi</text>
      <path class="l" d="M120 190 H146" marker-end="url(#r02i-ah)" />

      <rect class="n-plain" x="150" y="164" width="150" height="52" rx="8" />
      <text class="t-xs t-b" x="225" y="182">sorgu kalıbı</text>
      <text class="t-xs t-mono" x="225" y="200">"query: " + soru</text>
      <path class="l" d="M300 190 H326" marker-end="url(#r02i-ah)" />

      <rect class="n-accent" x="330" y="164" width="130" height="52" rx="8" />
      <text class="t-sm t-b t-on-accent" x="395" y="182">Gömme modeli</text>
      <text class="t-xs t-on-accent" x="395" y="200">aynı ad ve sürüm</text>
      <path class="l" d="M460 190 H596" marker-end="url(#r02i-ah)" />
      <text class="t-xs t-muted" x="528" y="180">sorgu vektörü</text>

      <rect class="n-tip" x="600" y="164" width="110" height="52" rx="8" />
      <text class="t-sm t-b t-on-tip" x="655" y="182">En yakın k</text>
      <text class="t-xs t-on-tip" x="655" y="200">parça</text>

      <text class="t-xs t-muted" x="360" y="238">Önekler e5 modellerinin kuralıdır; başka modeller başka kalıp ya da talimat ister.</text>
    </svg>
  </DiagramFrame>
</template>
