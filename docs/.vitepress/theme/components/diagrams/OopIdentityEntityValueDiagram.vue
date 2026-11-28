<template>
  <DiagramFrame caption="Varlık ve değer nesnesi. Bir müşteri adını değiştirse de aynı Id ile aynı müşteridir; adı aynı olan başka bir müşteri ise farklı Id ile farklı bir müşteridir. Para gibi değer nesnelerinde ise yalnızca değerler önemlidir: Değerleri aynı iki nesne eşittir ve değiştirmek, yeni bir nesne oluşturmak demektir.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="ope12-title ope12-desc">
      <title id="ope12-title">Musteri varlığı ve Para değer nesnesi</title>
      <desc id="ope12-desc">Solda Varlık başlığı. Id 7 ve Ad Ayşe Yılmaz olan müşteri kutusundan, Id 7 ve Ad Ayşe Kaya olan kutuya ok: ad değişti, yine aynı müşteri. Altında Id 8 ve Ad Ayşe Kaya olan kutu: aynı ad, farklı Id, farklı müşteri. Sağda Değer nesnesi başlığı. İki ayrı 100 TRY kutusu arasında eşittir işareti: iki ayrı nesne, eşit. Altında 100 TRY kutusundan 150 TRY kutusuna ok: with ile yeni nesne, eskisi aynı kalır.</desc>
      <defs>
        <marker id="ope12-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-accent" x="180" y="18">Varlık: kimliğe bakılır</text>

      <rect class="n-accent" x="20" y="40" width="145" height="70" rx="8" />
      <text class="t-xs t-on-accent" x="92" y="56">Musteri</text>
      <text class="t-sm t-mono t-b t-on-accent" x="92" y="76">Id = 7</text>
      <text class="t-xs t-mono t-on-accent" x="92" y="96">Ayşe Yılmaz</text>

      <path class="l" d="M165 75 H191" marker-end="url(#ope12-ah)" />

      <rect class="n-accent" x="195" y="40" width="145" height="70" rx="8" />
      <text class="t-xs t-on-accent" x="267" y="56">Musteri</text>
      <text class="t-sm t-mono t-b t-on-accent" x="267" y="76">Id = 7</text>
      <text class="t-xs t-mono t-on-accent" x="267" y="96">Ayşe Kaya</text>

      <text class="t-xs t-accent" x="180" y="128">ad değişti: yine aynı müşteri</text>

      <path class="l l-thin l-dash" d="M267 110 V150" />
      <rect class="n" x="195" y="150" width="145" height="70" rx="8" />
      <text class="t-xs t-muted" x="267" y="166">Musteri</text>
      <text class="t-sm t-mono t-b" x="267" y="186">Id = 8</text>
      <text class="t-xs t-mono" x="267" y="206">Ayşe Kaya</text>

      <text class="t-xs t-danger" x="100" y="178">aynı ad, farklı Id:</text>
      <text class="t-xs t-danger" x="100" y="194">farklı müşteri</text>

      <text class="t-sm t-b t-tip" x="542" y="18">Değer nesnesi: değerlere bakılır</text>

      <rect class="n-tip" x="380" y="40" width="145" height="70" rx="8" />
      <text class="t-xs t-on-tip" x="452" y="60">Para</text>
      <text class="t-sm t-mono t-b t-on-tip" x="452" y="84">100 TRY</text>
      <text class="t-lg t-tip" x="542" y="75">=</text>
      <rect class="n-tip" x="560" y="40" width="145" height="70" rx="8" />
      <text class="t-xs t-on-tip" x="632" y="60">Para</text>
      <text class="t-sm t-mono t-b t-on-tip" x="632" y="84">100 TRY</text>

      <text class="t-xs t-tip" x="542" y="128">iki ayrı nesne, eşit</text>

      <rect class="n-tip" x="380" y="150" width="145" height="70" rx="8" />
      <text class="t-xs t-on-tip" x="452" y="170">Para</text>
      <text class="t-sm t-mono t-b t-on-tip" x="452" y="194">100 TRY</text>
      <path class="l" d="M525 185 H556" marker-end="url(#ope12-ah)" />
      <rect class="n" x="560" y="150" width="145" height="70" rx="8" />
      <text class="t-xs t-muted" x="632" y="170">yeni Para</text>
      <text class="t-sm t-mono t-b" x="632" y="194">150 TRY</text>

      <text class="t-xs t-mono" x="542" y="240">with { Tutar = 150 }</text>
      <text class="t-xs t-muted" x="542" y="256">yeni nesne; eskisi aynı kalır</text>
    </svg>
  </DiagramFrame>
</template>
