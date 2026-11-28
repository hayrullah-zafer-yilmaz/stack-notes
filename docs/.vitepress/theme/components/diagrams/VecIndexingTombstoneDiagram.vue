<template>
  <DiagramFrame caption="Birçok indeks bir kaydı silince onu hemen yapıdan çıkarmaz, yalnızca bir mezar taşıyla işaretler. Arama işaretli kayıtları sonuçtan atar ama onlar hala bellekte yer kaplar ve aramada dolaşılır. Silinenlerin oranı bir eşiği geçince indeks sıkıştırılır ya da yeniden kurulur.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="vce5-title vce5-desc">
      <title id="vce5-title">Mezar taşıyla silme ve sıkıştırma</title>
      <desc id="vce5-desc">Üst sırada sekiz kayıt var; b0, b1 ve b2 silindi olarak işaretlenmiş ama hala sırada duruyor. Bir ok aşağıdaki sıraya iniyor: sıkıştırmadan sonra yalnızca beş kayıt kalmış.</desc>
      <defs>
        <marker id="vce5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="30">Silmeden sonra: 8 kayıt, 3 mezar taşı</text>
      <rect class="n-danger" x="20" y="46" width="76" height="44" rx="6" />
      <text class="t-sm t-mono t-on-danger" x="58" y="62">b0</text>
      <text class="t-xs t-on-danger" x="58" y="79">silindi</text>
      <rect class="n-danger" x="106" y="46" width="76" height="44" rx="6" />
      <text class="t-sm t-mono t-on-danger" x="144" y="62">b1</text>
      <text class="t-xs t-on-danger" x="144" y="79">silindi</text>
      <rect class="n-danger" x="192" y="46" width="76" height="44" rx="6" />
      <text class="t-sm t-mono t-on-danger" x="230" y="62">b2</text>
      <text class="t-xs t-on-danger" x="230" y="79">silindi</text>
      <rect class="n" x="278" y="46" width="76" height="44" rx="6" />
      <text class="t-sm t-mono" x="316" y="68">b3</text>
      <rect class="n" x="364" y="46" width="76" height="44" rx="6" />
      <text class="t-sm t-mono" x="402" y="68">b4</text>
      <rect class="n" x="450" y="46" width="76" height="44" rx="6" />
      <text class="t-sm t-mono" x="488" y="68">b5</text>
      <rect class="n" x="536" y="46" width="76" height="44" rx="6" />
      <text class="t-sm t-mono" x="574" y="68">b6</text>
      <rect class="n" x="622" y="46" width="76" height="44" rx="6" />
      <text class="t-sm t-mono" x="660" y="68">b7</text>

      <path class="l" d="M360 100 V150" marker-end="url(#vce5-ah)" />
      <text class="t-xs t-muted t-start" x="372" y="118">silinen oranı 3/8 = 0,375</text>
      <text class="t-xs t-muted t-start" x="372" y="136">eşik 0,3 aşıldı: sıkıştır</text>

      <text class="t-sm t-b t-start" x="20" y="166">Sıkıştırmadan sonra: 5 kayıt</text>
      <rect class="n-tip" x="20" y="182" width="76" height="44" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="58" y="204">b3</text>
      <rect class="n-tip" x="106" y="182" width="76" height="44" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="144" y="204">b4</text>
      <rect class="n-tip" x="192" y="182" width="76" height="44" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="230" y="204">b5</text>
      <rect class="n-tip" x="278" y="182" width="76" height="44" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="316" y="204">b6</text>
      <rect class="n-tip" x="364" y="182" width="76" height="44" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="402" y="204">b7</text>
    </svg>
  </DiagramFrame>
</template>
