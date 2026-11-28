<template>
  <DiagramFrame caption="Kaynak gösterme zinciri. Cevaptaki bir cümleden, açılabilir bir adrese kadar beş halka vardır. Cümleyi parçaya atıf adımı bağlar; parçayı belgeye, sürüme ve konuma veri alımı sırasında yazılan üst veri bağlar. Ortadaki üç halka indeksleme sırasında kurulmadıysa, sorgu anında geri kazanılamaz.">
    <svg viewBox="0 0 720 220" role="img" aria-labelledby="r03c-title r03c-desc">
      <title id="r03c-title">Cevap cümlesinden kaynak adresine zincir</title>
      <desc id="r03c-desc">Soldan sağa beş kutu oklarla bağlı: cevap cümlesi, parça kimliği, belge kimliği ve sürüm, konum yani sayfa ve karakter aralığı, açılabilir adres. Her kutunun altında o bağı kuran adım yazar: atıf, indeks üst verisi, belge kaydı, parçalama, gösterim. Ortadaki üç kutunun üstünde veri alımında kurulur diye bir kesikli çerçeve vardır.</desc>
      <defs>
        <marker id="r03c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="148" y="34" width="420" height="124" rx="10" />
      <text class="t-xs t-b t-muted" x="358" y="48">veri alımında kurulur</text>

      <rect class="n-tip" x="10" y="70" width="124" height="70" rx="8" />
      <text class="t-sm t-b t-on-tip" x="72" y="94">Cevap cümlesi</text>
      <text class="t-xs t-on-tip" x="72" y="114">"… 14 gün … [1]"</text>

      <path class="l" d="M134 105 H156" marker-end="url(#r03c-ah)" />
      <rect class="n-accent" x="160" y="70" width="124" height="70" rx="8" />
      <text class="t-sm t-b t-on-accent" x="222" y="94">Parça kimliği</text>
      <text class="t-xs t-mono t-on-accent" x="222" y="114">8a888356e96c</text>

      <path class="l" d="M284 105 H296" marker-end="url(#r03c-ah)" />
      <rect class="n-accent" x="300" y="70" width="124" height="70" rx="8" />
      <text class="t-sm t-b t-on-accent" x="362" y="94">Belge ve sürüm</text>
      <text class="t-xs t-on-accent" x="362" y="114">iade-politikasi</text>
      <text class="t-xs t-on-accent" x="362" y="128">2026-09-01</text>

      <path class="l" d="M424 105 H436" marker-end="url(#r03c-ah)" />
      <rect class="n-accent" x="440" y="70" width="124" height="70" rx="8" />
      <text class="t-sm t-b t-on-accent" x="502" y="94">Konum</text>
      <text class="t-xs t-on-accent" x="502" y="114">s. 1 · karakter 0–65</text>

      <path class="l" d="M564 105 H582" marker-end="url(#r03c-ah)" />
      <rect class="n-info" x="586" y="70" width="124" height="70" rx="8" />
      <text class="t-sm t-b t-on-info" x="648" y="94">Açılabilir adres</text>
      <text class="t-xs t-mono t-on-info" x="648" y="114">…pdf#page=1</text>
      <text class="t-xs t-mono t-on-info" x="648" y="128">…#:~:text=…</text>

      <text class="t-xs t-muted" x="72" y="184">atıf adımı</text>
      <text class="t-xs t-muted" x="222" y="184">indeks üst verisi</text>
      <text class="t-xs t-muted" x="362" y="184">belge kaydı</text>
      <text class="t-xs t-muted" x="502" y="184">parçalama</text>
      <text class="t-xs t-muted" x="648" y="184">gösterim</text>
    </svg>
  </DiagramFrame>
</template>
