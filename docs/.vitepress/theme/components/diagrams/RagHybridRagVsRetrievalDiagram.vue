<template>
  <DiagramFrame caption="Adları benzeyen iki farklı fikir. Solda hibrit getirme: aynı metin koleksiyonu iki farklı arama yöntemiyle (yoğun vektör araması ve seyrek anahtar sözcük araması) taranır ve sonuç listeleri birleştirilir; çıktı yine metin parçalarıdır. Sağda hibrit RAG: farklı türdeki kaynaklar (metin parçaları, bir SQL veritabanı, bir bilgi grafı) kendi sorgu yöntemleriyle sorgulanır ve çıktılar tek bir cevapta kanıt olarak birleşir. Hibrit RAG'in metin kolu kendi içinde hibrit getirme kullanabilir.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="r11l-title r11l-desc">
      <title id="r11l-title">Hibrit getirme ile hibrit RAG arasındaki fark</title>
      <desc id="r11l-desc">İki panel. Sol panel hibrit getirme: bir metin koleksiyonundan yoğun arama ve seyrek arama olmak üzere iki ok çıkıyor, ikisi RRF ile birleşiyor ve sonuç metin parçaları. Sağ panel hibrit RAG: metin, SQL ve bilgi grafı olmak üzere üç farklı kaynak, kendi sorgu yöntemleriyle kanıt üretiyor ve kanıtlar tek bir cevapta birleşiyor.</desc>
      <defs>
        <marker id="r11l-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="10" y="10" width="340" height="210" rx="10" />
      <text class="t-sm t-b" x="180" y="34">Hibrit getirme (17.51)</text>
      <text class="t-xs t-muted" x="180" y="52">tek kaynak türü, iki arama yöntemi</text>
      <rect class="n" x="24" y="104" width="90" height="44" rx="8" />
      <text class="t-xs t-b" x="69" y="122">metin</text>
      <text class="t-xs" x="69" y="138">koleksiyonu</text>
      <path class="l" d="M114 116 L138 88" marker-end="url(#r11l-ah)" />
      <path class="l" d="M114 136 L138 164" marker-end="url(#r11l-ah)" />
      <rect class="n-info" x="142" y="68" width="90" height="36" rx="8" />
      <text class="t-xs t-on-info" x="187" y="90">yoğun arama</text>
      <rect class="n-info" x="142" y="148" width="90" height="36" rx="8" />
      <text class="t-xs t-on-info" x="187" y="170">seyrek (BM25)</text>
      <path class="l" d="M232 86 L256 116" marker-end="url(#r11l-ah)" />
      <path class="l" d="M232 166 L256 136" marker-end="url(#r11l-ah)" />
      <rect class="n-tip" x="260" y="104" width="80" height="44" rx="8" />
      <text class="t-xs t-b t-on-tip" x="300" y="122">RRF</text>
      <text class="t-xs t-on-tip" x="300" y="138">→ parçalar</text>

      <rect class="n-ghost" x="370" y="10" width="340" height="210" rx="10" />
      <text class="t-sm t-b" x="540" y="34">Hibrit RAG (17.88)</text>
      <text class="t-xs t-muted" x="540" y="52">farklı kaynak türleri, tek cevap</text>
      <rect class="n" x="384" y="68" width="110" height="36" rx="8" />
      <text class="t-xs" x="439" y="90">metin parçaları</text>
      <rect class="n-info" x="384" y="108" width="110" height="36" rx="8" />
      <text class="t-xs t-on-info" x="439" y="130">SQL veritabanı</text>
      <rect class="n-accent" x="384" y="148" width="110" height="36" rx="8" />
      <text class="t-xs t-on-accent" x="439" y="170">bilgi grafı</text>
      <path class="l" d="M494 86 L586 116" marker-end="url(#r11l-ah)" />
      <path class="l" d="M494 126 H582" marker-end="url(#r11l-ah)" />
      <path class="l" d="M494 166 L586 136" marker-end="url(#r11l-ah)" />
      <rect class="n-tip" x="590" y="100" width="110" height="52" rx="8" />
      <text class="t-xs t-b t-on-tip" x="645" y="122">kanıtlar</text>
      <text class="t-xs t-on-tip" x="645" y="138">→ tek cevap</text>
      <text class="t-xs t-muted" x="540" y="206">metin kolu kendi içinde hibrit getirme kullanabilir</text>
    </svg>
  </DiagramFrame>
</template>
