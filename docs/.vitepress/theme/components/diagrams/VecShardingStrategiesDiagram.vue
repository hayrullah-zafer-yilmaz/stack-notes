<template>
  <DiagramFrame caption="Üç parçalama yolu. Karma ile her vektör kimliğinin karmasına göre bir parçaya düşer: parçalar dengeli dolar, ama her konu her parçaya dağıldığı için her sorgu bütün parçalara gitmek zorundadır. Anlamsal parçalamada benzer vektörler aynı parçada toplanır ve sorgu yalnızca yakın parçalara gönderilebilir. Kiracıya göre parçalamada her müşterinin verisi kendi parçasındadır; büyük bir müşteri ise tek bir parçayı şişirir.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="vch7-title vch7-desc">
      <title id="vch7-title">Karma, anlamsal ve kiracıya göre parçalama</title>
      <desc id="vch7-desc">Üç sütun. Solda karma ile parçalama: üç parçanın her birinde spor, ekonomi ve sağlık noktaları karışık. Ortada anlamsal parçalama: her parçada tek bir konunun noktaları. Sağda kiracıya göre parçalama: birinci parçada büyük kiracı A'nın uzun çubuğu ve sıcak parça uyarısı, diğer parçalarda küçük kiracıların kısa çubukları. Altta her yolun artısı ve eksisi yazılı.</desc>

      <text class="t-sm t-b" x="120" y="24">Karma (hash)</text>
      <rect class="n" x="20" y="46" width="200" height="60" rx="6" />
      <text class="t-xs t-b t-start" x="30" y="76">P1</text>
      <circle class="n-accent" cx="76" cy="76" r="6" />
      <circle class="n-info" cx="96" cy="76" r="6" />
      <circle class="n-tip" cx="116" cy="76" r="6" />
      <circle class="n-info" cx="136" cy="76" r="6" />
      <circle class="n-accent" cx="156" cy="76" r="6" />
      <circle class="n-tip" cx="176" cy="76" r="6" />
      <circle class="n-accent" cx="196" cy="76" r="6" />
      <rect class="n" x="20" y="120" width="200" height="60" rx="6" />
      <text class="t-xs t-b t-start" x="30" y="150">P2</text>
      <circle class="n-tip" cx="76" cy="150" r="6" />
      <circle class="n-accent" cx="96" cy="150" r="6" />
      <circle class="n-info" cx="116" cy="150" r="6" />
      <circle class="n-accent" cx="136" cy="150" r="6" />
      <circle class="n-tip" cx="156" cy="150" r="6" />
      <circle class="n-info" cx="176" cy="150" r="6" />
      <circle class="n-info" cx="196" cy="150" r="6" />
      <rect class="n" x="20" y="194" width="200" height="60" rx="6" />
      <text class="t-xs t-b t-start" x="30" y="224">P3</text>
      <circle class="n-info" cx="76" cy="224" r="6" />
      <circle class="n-tip" cx="96" cy="224" r="6" />
      <circle class="n-accent" cx="116" cy="224" r="6" />
      <circle class="n-tip" cx="136" cy="224" r="6" />
      <circle class="n-info" cx="156" cy="224" r="6" />
      <circle class="n-accent" cx="176" cy="224" r="6" />
      <circle class="n-tip" cx="196" cy="224" r="6" />

      <text class="t-sm t-b" x="360" y="24">Anlamsal (küme)</text>
      <rect class="n" x="260" y="46" width="200" height="60" rx="6" />
      <text class="t-xs t-b t-start" x="270" y="76">P1</text>
      <circle class="n-accent" cx="316" cy="76" r="6" />
      <circle class="n-accent" cx="336" cy="76" r="6" />
      <circle class="n-accent" cx="356" cy="76" r="6" />
      <circle class="n-accent" cx="376" cy="76" r="6" />
      <circle class="n-accent" cx="396" cy="76" r="6" />
      <circle class="n-accent" cx="416" cy="76" r="6" />
      <circle class="n-accent" cx="436" cy="76" r="6" />
      <rect class="n" x="260" y="120" width="200" height="60" rx="6" />
      <text class="t-xs t-b t-start" x="270" y="150">P2</text>
      <circle class="n-info" cx="316" cy="150" r="6" />
      <circle class="n-info" cx="336" cy="150" r="6" />
      <circle class="n-info" cx="356" cy="150" r="6" />
      <circle class="n-info" cx="376" cy="150" r="6" />
      <circle class="n-info" cx="396" cy="150" r="6" />
      <circle class="n-info" cx="416" cy="150" r="6" />
      <circle class="n-info" cx="436" cy="150" r="6" />
      <rect class="n" x="260" y="194" width="200" height="60" rx="6" />
      <text class="t-xs t-b t-start" x="270" y="224">P3</text>
      <circle class="n-tip" cx="316" cy="224" r="6" />
      <circle class="n-tip" cx="336" cy="224" r="6" />
      <circle class="n-tip" cx="356" cy="224" r="6" />
      <circle class="n-tip" cx="376" cy="224" r="6" />
      <circle class="n-tip" cx="396" cy="224" r="6" />
      <circle class="n-tip" cx="416" cy="224" r="6" />
      <circle class="n-tip" cx="436" cy="224" r="6" />

      <text class="t-sm t-b" x="600" y="24">Kiracıya göre</text>
      <rect class="n-warn" x="500" y="46" width="200" height="60" rx="6" />
      <text class="t-xs t-b t-start t-on-warn" x="510" y="64">P1  kiracı A</text>
      <rect class="n-danger" x="510" y="78" width="105" height="16" rx="2" />
      <rect class="n" x="500" y="120" width="200" height="60" rx="6" />
      <text class="t-xs t-b t-start" x="510" y="138">P2  kiracı B, C</text>
      <rect class="n-info" x="510" y="152" width="45" height="16" rx="2" />
      <rect class="n" x="500" y="194" width="200" height="60" rx="6" />
      <text class="t-xs t-b t-start" x="510" y="212">P3  kiracı D, E, F …</text>
      <rect class="n-info" x="510" y="226" width="25" height="16" rx="2" />
      <text class="t-xs t-b t-on-warn t-end" x="690" y="86">sıcak parça</text>

      <text class="t-xs t-tip" x="120" y="280">dengeli dağılım</text>
      <text class="t-xs t-warn" x="120" y="298">her sorgu her parçaya gider</text>
      <text class="t-xs t-tip" x="360" y="280">sorgu yalnızca yakın parçalara</text>
      <text class="t-xs t-warn" x="360" y="298">sınırdaki komşular kaçabilir</text>
      <text class="t-xs t-tip" x="600" y="280">yalıtım ve silme kolay</text>
      <text class="t-xs t-warn" x="600" y="298">büyük kiracı sıcak parça yaratır</text>

      <circle class="n-accent" cx="250" cy="326" r="6" />
      <text class="t-xs t-start" x="262" y="326">spor</text>
      <circle class="n-info" cx="320" cy="326" r="6" />
      <text class="t-xs t-start" x="332" y="326">ekonomi</text>
      <circle class="n-tip" cx="410" cy="326" r="6" />
      <text class="t-xs t-start" x="422" y="326">sağlık</text>
    </svg>
  </DiagramFrame>
</template>
