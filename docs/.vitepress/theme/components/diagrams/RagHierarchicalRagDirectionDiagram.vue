<template>
  <DiagramFrame caption="Büyük ve küçük birimleri birlikte kullanan üç yaklaşım. Ebeveyn-çocuk parçalamada küçük parçalarda aranır ve bulunan parçanın büyük ebeveyni bağlama verilir: arama aşağıda, bağlam yukarıdadır. Hiyerarşik RAG'de önce büyük birimin özetinde aranır, sonra onun içindeki küçük parçalara inilir: arama yukarıdan aşağı daralır. RAPTOR'un düzleştirilmiş ağacında özetler ve parçalar tek havuzda yarışır.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r11d-title r11d-desc">
      <title id="r11d-title">Aşağıdan yukarı, yukarıdan aşağı ve tek havuz</title>
      <desc id="r11d-desc">Üç sütun. Birinci sütun ebeveyn-çocuk parçalama: alttaki küçük parçada arama yapılır, yukarı doğru bir okla büyük ebeveyn parça bağlama verilir. İkinci sütun hiyerarşik RAG: üstteki belge özetinde ilk arama yapılır, aşağı doğru bir okla seçilen belgenin parçalarında ikinci arama yapılır ve parça bağlama verilir. Üçüncü sütun RAPTOR düzleştirilmiş ağaç: özetler ve parçalar yan yana tek bir havuzda, tek aramayla sıralanır.</desc>
      <defs>
        <marker id="r11d-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="10" y="10" width="226" height="240" rx="10" />
      <text class="t-sm t-b" x="123" y="34">Ebeveyn-çocuk</text>
      <text class="t-xs t-muted" x="123" y="52">aşağıdan yukarı</text>
      <rect class="n-tip" x="38" y="70" width="170" height="44" rx="8" />
      <text class="t-xs t-b t-on-tip" x="123" y="89">büyük ebeveyn parça</text>
      <text class="t-xs t-on-tip" x="123" y="104">2. bağlama verilir</text>
      <rect class="n-accent" x="68" y="180" width="110" height="44" rx="8" />
      <text class="t-xs t-b t-on-accent" x="123" y="199">küçük parça</text>
      <text class="t-xs t-on-accent" x="123" y="214">1. burada ara</text>
      <path class="l-accent" d="M123 178 V118" marker-end="url(#r11d-ah)" />

      <rect class="n-ghost" x="247" y="10" width="226" height="240" rx="10" />
      <text class="t-sm t-b" x="360" y="34">Hiyerarşik RAG</text>
      <text class="t-xs t-muted" x="360" y="52">yukarıdan aşağı</text>
      <rect class="n-accent" x="275" y="70" width="170" height="44" rx="8" />
      <text class="t-xs t-b t-on-accent" x="360" y="89">belge ya da bölüm özeti</text>
      <text class="t-xs t-on-accent" x="360" y="104">1. burada ara, seç</text>
      <rect class="n-accent" x="305" y="180" width="110" height="44" rx="8" />
      <text class="t-xs t-b t-on-accent" x="360" y="199">küçük parça</text>
      <text class="t-xs t-on-accent" x="360" y="214">2. içeride ara</text>
      <path class="l-accent" d="M360 116 V176" marker-end="url(#r11d-ah)" />

      <rect class="n-ghost" x="484" y="10" width="226" height="240" rx="10" />
      <text class="t-sm t-b" x="597" y="34">RAPTOR (düzleştirilmiş)</text>
      <text class="t-xs t-muted" x="597" y="52">tek havuz</text>
      <rect class="n-accent" x="502" y="110" width="90" height="44" rx="8" />
      <text class="t-xs t-b t-on-accent" x="547" y="129">özetler</text>
      <text class="t-xs t-on-accent" x="547" y="144">aynı listede</text>
      <rect class="n-accent" x="602" y="110" width="90" height="44" rx="8" />
      <text class="t-xs t-b t-on-accent" x="647" y="129">parçalar</text>
      <text class="t-xs t-on-accent" x="647" y="144">aynı listede</text>
      <text class="t-xs t-muted" x="597" y="190">tek arama, token bütçesine</text>
      <text class="t-xs t-muted" x="597" y="206">kadar en iyiler</text>
    </svg>
  </DiagramFrame>
</template>
