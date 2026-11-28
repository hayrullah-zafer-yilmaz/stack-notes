<template>
  <DiagramFrame caption="Bileşenler arasındaki sözleşme: indeksteki bir parça kaydı yalnızca metinden ve vektörden oluşmaz. Kimlik, belge ve sürüm, tarih ve erişim bilgisi de parçayla birlikte saklanır ve hattın farklı bileşenleri tarafından kullanılır. Bu alanlardan biri eksikse, ilgili iş (atıf, silme, tazelik, yetki) sonradan yapılamaz.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r01d-title r01d-desc">
      <title id="r01d-title">Bir parça kaydının alanları ve onları kullanan bileşenler</title>
      <desc id="r01d-desc">Solda bir parça kaydı kutusu altı alan içerir: kimlik, belge, metin, vektör, tarih ve erişim. Her alandan sağdaki bir kutuya ok gider. Kimlik atıf ve silmeye, belge kaynak gösterme ve sürüm seçimine, metin prompt'a, vektör benzerlik aramasına, tarih tazelik filtresine, erişim getirmeden önceki yetki filtresine gider. Yetki kutusu uyarı rengindedir.</desc>
      <defs>
        <marker id="r01d-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="30" y="20" width="270" height="265" rx="10" />
      <text class="t-sm t-b" x="165" y="44">Parça kaydı</text>

      <text class="t-xs t-mono t-b t-start" x="48" y="85">kimlik</text>
      <text class="t-xs t-mono t-muted t-start" x="128" y="85">p3</text>
      <text class="t-xs t-mono t-b t-start" x="48" y="120">belge</text>
      <text class="t-xs t-mono t-muted t-start" x="128" y="120">maas_bantlari.xlsx v4</text>
      <text class="t-xs t-mono t-b t-start" x="48" y="155">metin</text>
      <text class="t-xs t-mono t-muted t-start" x="128" y="155">"Kıdemli mühendis..."</text>
      <text class="t-xs t-mono t-b t-start" x="48" y="190">vektör</text>
      <text class="t-xs t-mono t-muted t-start" x="128" y="190">[0.12, -0.40, ...]</text>
      <text class="t-xs t-mono t-b t-start" x="48" y="225">tarih</text>
      <text class="t-xs t-mono t-muted t-start" x="128" y="225">2026-11-02</text>
      <text class="t-xs t-mono t-b t-start" x="48" y="260">erişim</text>
      <text class="t-xs t-mono t-muted t-start" x="128" y="260">ik</text>

      <path class="l l-thin" d="M300 85 H416" marker-end="url(#r01d-ah)" />
      <rect class="n" x="420" y="70" width="280" height="30" rx="6" />
      <text class="t-xs" x="560" y="85">Atıf ve silme: hangi parça?</text>

      <path class="l l-thin" d="M300 120 H416" marker-end="url(#r01d-ah)" />
      <rect class="n" x="420" y="105" width="280" height="30" rx="6" />
      <text class="t-xs" x="560" y="120">Kaynak gösterme, doğru sürüm</text>

      <path class="l l-thin" d="M300 155 H416" marker-end="url(#r01d-ah)" />
      <rect class="n-accent" x="420" y="140" width="280" height="30" rx="6" />
      <text class="t-xs t-on-accent" x="560" y="155">Prompt'a giren metin</text>

      <path class="l l-thin" d="M300 190 H416" marker-end="url(#r01d-ah)" />
      <rect class="n-info" x="420" y="175" width="280" height="30" rx="6" />
      <text class="t-xs t-on-info" x="560" y="190">Benzerlik araması</text>

      <path class="l l-thin" d="M300 225 H416" marker-end="url(#r01d-ah)" />
      <rect class="n" x="420" y="210" width="280" height="30" rx="6" />
      <text class="t-xs" x="560" y="225">Tazelik ve zaman filtresi</text>

      <path class="l l-thin" d="M300 260 H416" marker-end="url(#r01d-ah)" />
      <rect class="n-danger" x="420" y="245" width="280" height="30" rx="6" />
      <text class="t-xs t-on-danger" x="560" y="260">Yetki filtresi: getirmeden önce</text>
    </svg>
  </DiagramFrame>
</template>
