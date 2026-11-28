<template>
  <DiagramFrame caption="Döngüsel statik başlatma tek bir iş parçacığında. Fiyat'ın başlatıcısı Vergi'yi başlatır; Vergi'nin başlatıcısı Fiyat'a geri döndüğünde Fiyat zaten başlatılmaktadır. Çalışma zamanı kendi kendini beklemez ve alanın o anki değerini, yani 0'ı verir.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="c507c-title c507c-desc">
      <title id="c507c-title">Fiyat ve Vergi sınıflarının döngüsel statik başlatılması</title>
      <desc id="c507c-desc">Solda Fiyat, sağda Vergi sınıfı var. Fiyat'ın alanı Taban = Vergi.Taban + 100, Vergi'nin alanı Taban = Fiyat.Taban / 10. Fiyat'tan Vergi'ye giden ok Vergi'nin başlatılmasını, Vergi'den Fiyat'a dönen kesik ok henüz 0 olan değerin okunmasını gösteriyor. Altta dört numaralı adım ve sonuç değerleri yazılı.</desc>
      <defs>
        <marker id="c507c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c507c-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="40" y="24" width="250" height="76" rx="8" />
      <text class="t-sm t-b" x="165" y="46">Fiyat</text>
      <text class="t-xs t-mono" x="165" y="74">Taban = Vergi.Taban + 100</text>

      <rect class="n-strong" x="430" y="24" width="250" height="76" rx="8" />
      <text class="t-sm t-b" x="555" y="46">Vergi</text>
      <text class="t-xs t-mono" x="555" y="74">Taban = Fiyat.Taban / 10</text>

      <path class="l" d="M290 48 H428" marker-end="url(#c507c-ah)" />
      <text class="t-xs t-b" x="360" y="36">2</text>
      <path class="l-danger l-dash" d="M430 82 H292" marker-end="url(#c507c-ahd)" />
      <text class="t-xs t-b t-danger" x="360" y="96">3</text>

      <text class="t-xs t-start" x="40" y="136">1. Program Fiyat.Taban'ı okur: Fiyat'ın başlatılması başlar.</text>
      <text class="t-xs t-start" x="40" y="160">2. Fiyat'ın başlatıcısı Vergi.Taban'ı ister: Vergi'nin başlatılması başlar.</text>
      <text class="t-xs t-start t-danger" x="40" y="184">3. Vergi'nin başlatıcısı Fiyat.Taban'ı okur: Fiyat bu iş parçacığında zaten başlatılıyor, değer hala 0.</text>
      <text class="t-xs t-start" x="40" y="208">4. Vergi.Taban = 0 / 10 = 0 olur; Fiyat'a dönülür ve Fiyat.Taban = 0 + 100 = 100 olur.</text>

      <rect class="n-warn" x="40" y="224" width="640" height="32" rx="6" />
      <text class="t-xs t-on-warn" x="360" y="240">Önce Vergi'ye dokunulsaydı sonuç Vergi.Taban = 10, Fiyat.Taban = 100 olurdu</text>
    </svg>
  </DiagramFrame>
</template>
