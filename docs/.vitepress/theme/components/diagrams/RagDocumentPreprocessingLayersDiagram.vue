<template>
  <DiagramFrame caption="Ön işlemenin ara çıktılarını ayrı katmanlar olarak saklamak. Her katman, kendisini üreten adımın sürümüyle birlikte yazılır. Bir adım değişince yalnızca o adımın ürettiği katman ve ondan sonrakiler yeniden üretilir; ham bayt kaynaktan bir kez alınır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r04d-title r04d-desc">
      <title id="r04d-title">Ara katmanlar ve hangi değişikliğin neyi yeniden ürettiği</title>
      <desc id="r04d-desc">Soldan sağa dört katman: ham bayt ve kaynak üst verisi, ayrıştırılmış yapı, temiz metin, parçalar ve vektörler. Her katmanın altında kaydedilen sürüm yazıyor. Altta üç çubuk: ayrıştırıcı güncellenince ikinci katmandan sonuna kadar, temizlik kuralı değişince üçüncü katmandan sonuna kadar, parçalama ya da gömme modeli değişince yalnızca son katman yeniden üretilir.</desc>
      <defs>
        <marker id="r04d-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="24">Saklanan katmanlar</text>

      <rect class="n-strong" x="20" y="44" width="140" height="80" rx="8" />
      <text class="t-sm t-b" x="90" y="68">Ham</text>
      <text class="t-xs t-muted" x="90" y="90">bayt + kaynak</text>
      <text class="t-xs t-muted" x="90" y="106">üst verisi</text>
      <path class="l" d="M160 84 H196" marker-end="url(#r04d-ah)" />

      <rect class="n-info" x="200" y="44" width="140" height="80" rx="8" />
      <text class="t-sm t-b t-on-info" x="270" y="68">Ayrıştırılmış</text>
      <text class="t-xs t-on-info" x="270" y="90">başlık, tablo,</text>
      <text class="t-xs t-on-info" x="270" y="106">sayfa yapısı</text>
      <path class="l" d="M340 84 H376" marker-end="url(#r04d-ah)" />

      <rect class="n-info" x="380" y="44" width="140" height="80" rx="8" />
      <text class="t-sm t-b t-on-info" x="450" y="68">Temiz metin</text>
      <text class="t-xs t-on-info" x="450" y="90">normalleştirilmiş,</text>
      <text class="t-xs t-on-info" x="450" y="106">temizlenmiş</text>
      <path class="l" d="M520 84 H556" marker-end="url(#r04d-ah)" />

      <rect class="n-accent" x="560" y="44" width="140" height="80" rx="8" />
      <text class="t-sm t-b t-on-accent" x="630" y="68">Parçalar</text>
      <text class="t-xs t-on-accent" x="630" y="90">metin, üst veri</text>
      <text class="t-xs t-on-accent" x="630" y="106">ve vektörler</text>

      <text class="t-xs t-muted" x="90" y="142">kaynaktan bir kez</text>
      <text class="t-xs t-muted" x="270" y="142">+ ayrıştırıcı sürümü</text>
      <text class="t-xs t-muted" x="450" y="142">+ kural sürümü</text>
      <text class="t-xs t-muted" x="630" y="142">+ parçalama, model</text>

      <path class="l l-thin l-dash" d="M200 162 V284 M380 162 V284 M560 162 V284" />

      <text class="t-xs t-end" x="190" y="190">Ayrıştırıcı güncellendi</text>
      <rect class="n-warn" x="200" y="178" width="500" height="24" rx="4" />
      <text class="t-xs t-on-warn" x="450" y="190">yeniden üretilir</text>

      <text class="t-xs t-end" x="370" y="226">Temizlik kuralı değişti</text>
      <rect class="n-warn" x="380" y="214" width="320" height="24" rx="4" />
      <text class="t-xs t-on-warn" x="540" y="226">yeniden üretilir</text>

      <text class="t-xs t-end" x="550" y="262">Parçalama, model değişti</text>
      <rect class="n-warn" x="560" y="250" width="140" height="24" rx="4" />
      <text class="t-xs t-on-warn" x="630" y="262">yeniden üretilir</text>
    </svg>
  </DiagramFrame>
</template>
