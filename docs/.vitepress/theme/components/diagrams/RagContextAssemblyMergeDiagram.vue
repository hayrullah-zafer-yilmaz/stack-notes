<template>
  <DiagramFrame caption="Örtüşmeyle parçalanmış bir belgeden art arda iki parça gelirse, ikisi tek bir blokta birleştirilir. Örtüşen cümle bir kez kalır, blok iki parçanın puanlarından büyük olanı alır ve atıf için iki parça kimliğini de taşır.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r02p-title r02p-desc">
      <title id="r02p-title">Örtüşen komşu parçaları birleştirmek</title>
      <desc id="r02p-desc">Üç satır. Birinci satırda izin#3, puan 0,91: A ve B cümleleri. İkinci satırda izin#4, puan 0,84: B ve C cümleleri; B cümlesi birinci satırdaki B'nin tam altında, yani örtüşen kısım. Aşağı bir ok üçüncü satıra iner: birleşik blok A, B ve C cümlelerini birer kez içerir. Altta: puan 0,91, kimlikler izin#3 ve izin#4.</desc>
      <defs>
        <marker id="r02p-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-start" x="10" y="42">izin#3 (0,91)</text>
      <rect class="n-info" x="110" y="24" width="200" height="30" rx="4" />
      <text class="t-xs t-on-info" x="210" y="43">A: en az 10 gün bölünmeden</text>
      <rect class="n-warn" x="310" y="24" width="200" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="410" y="43">B: kalan günler iki parçaya</text>

      <text class="t-xs t-b t-start" x="10" y="94">izin#4 (0,84)</text>
      <rect class="n-warn" x="310" y="76" width="200" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="410" y="95">B: kalan günler iki parçaya</text>
      <rect class="n-info" x="510" y="76" width="200" height="30" rx="4" />
      <text class="t-xs t-on-info" x="610" y="95">C: kullanılmayan izin devreder</text>

      <text class="t-xs t-warn" x="410" y="124">örtüşme: aynı cümle iki kez</text>

      <path class="l" d="M410 132 V160" marker-end="url(#r02p-ah)" />

      <text class="t-xs t-b t-start" x="10" y="188">birleşik</text>
      <rect class="n-tip" x="110" y="170" width="600" height="30" rx="4" />
      <text class="t-xs t-on-tip" x="210" y="189">A: en az 10 gün bölünmeden</text>
      <text class="t-xs t-on-tip" x="410" y="189">B: kalan günler iki parçaya</text>
      <text class="t-xs t-on-tip" x="610" y="189">C: kullanılmayan izin devreder</text>

      <text class="t-xs t-muted" x="410" y="230">puan: 0,91 (ikisinin büyüğü) · kimlikler: izin#3, izin#4</text>
    </svg>
  </DiagramFrame>
</template>
