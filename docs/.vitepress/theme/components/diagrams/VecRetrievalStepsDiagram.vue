<template>
  <DiagramFrame caption="Bir vektör getirme isteğinin adımları. İndeks k sonuçtan fazlasını, N aday döndürür; sonraki adımlar bu adayları süzer, tekilleştirir ve çeşitlendirir. Bu yüzden N, istenen k'dan büyük seçilir. Her uygulama bütün adımları kullanmaz, ama sıra genellikle budur.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="vce8-title vce8-desc">
      <title id="vce8-title">Vektör getirmenin adımları</title>
      <desc id="vce8-desc">İki sıra halinde sekiz adım: sorgu metni, gömme modeli, vektör indeksinden N aday, üst veri filtresi, eşik, belge başına tekilleştirme, MMR ile çeşitlilik ve üst veriyle birlikte ilk k sonuç.</desc>
      <defs>
        <marker id="vce8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="24" width="155" height="60" rx="6" />
      <text class="t-sm t-b" x="97" y="46">1. Sorgu metni</text>
      <text class="t-xs t-muted" x="97" y="66">kullanıcının sorusu</text>
      <path class="l" d="M175 54 H193" marker-end="url(#vce8-ah)" />
      <rect class="n" x="197" y="24" width="155" height="60" rx="6" />
      <text class="t-sm t-b" x="274" y="46">2. Gömme modeli</text>
      <text class="t-xs t-muted" x="274" y="66">sorgu vektörü</text>
      <path class="l" d="M352 54 H370" marker-end="url(#vce8-ah)" />
      <rect class="n-accent" x="374" y="24" width="155" height="60" rx="6" />
      <text class="t-sm t-b t-on-accent" x="451" y="46">3. Vektör indeksi</text>
      <text class="t-xs t-on-accent" x="451" y="66">ilk N aday (ör. 100)</text>
      <path class="l" d="M529 54 H547" marker-end="url(#vce8-ah)" />
      <rect class="n" x="551" y="24" width="155" height="60" rx="6" />
      <text class="t-sm t-b" x="628" y="46">4. Üst veri filtresi</text>
      <text class="t-xs t-muted" x="628" y="66">yetki, tarih, dil</text>

      <path class="l" d="M628 84 V112 H97 V140" marker-end="url(#vce8-ah)" />

      <rect class="n" x="20" y="144" width="155" height="60" rx="6" />
      <text class="t-sm t-b" x="97" y="166">5. Eşik</text>
      <text class="t-xs t-muted" x="97" y="186">düşük puanları at</text>
      <path class="l" d="M175 174 H193" marker-end="url(#vce8-ah)" />
      <rect class="n" x="197" y="144" width="155" height="60" rx="6" />
      <text class="t-sm t-b" x="274" y="166">6. Tekilleştirme</text>
      <text class="t-xs t-muted" x="274" y="186">belge başına sınır</text>
      <path class="l" d="M352 174 H370" marker-end="url(#vce8-ah)" />
      <rect class="n" x="374" y="144" width="155" height="60" rx="6" />
      <text class="t-sm t-b" x="451" y="166">7. Çeşitlilik (MMR)</text>
      <text class="t-xs t-muted" x="451" y="186">tekrarları azalt</text>
      <path class="l" d="M529 174 H547" marker-end="url(#vce8-ah)" />
      <rect class="n-tip" x="551" y="144" width="155" height="60" rx="6" />
      <text class="t-sm t-b t-on-tip" x="628" y="166">8. İlk k + üst veri</text>
      <text class="t-xs t-on-tip" x="628" y="186">sayfa sayfa döndür</text>
    </svg>
  </DiagramFrame>
</template>
