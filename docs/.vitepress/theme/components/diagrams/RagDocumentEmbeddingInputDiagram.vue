<template>
  <DiagramFrame caption="Bir parçanın indeks kaydı nasıl kurulur? Modele giden gömme metni üç parçadan oluşur: modelin istediği belge öneki, belgenin başlık yolu ve parçanın kendisi. Kullanıcıya ve LLM'e ise yalnızca parçanın metni gösterilir. Kayıt vektörün yanında, onu üreten model, sürüm ve kalıp bilgisini, içeriğin parmak izini ve yetki bilgisini de taşır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r02k-title r02k-desc">
      <title id="r02k-title">Gömme metni, gösterim metni ve indeks kaydı</title>
      <desc id="r02k-desc">Solda alt alta üç kutu: passage öneki, Masraf politikası büyüktür Ekipman başlık yolu ve parçanın metni. Üçü ortadaki gömme metni kutusunda birleşir, oradan gömme modeline ve sağdaki indeks kaydına gider. Parçanın metninden aşağıdan dolaşan kesik bir ok, kayıttaki gösterim metni alanına gider. İndeks kaydı kutusu kimlik, gösterim metni, vektör, model, sürüm ve kalıp, parmak izi, başlık yolu ve yetki alanlarını listeler.</desc>
      <defs>
        <marker id="r02k-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-muted t-start" x="10" y="20">Gömme metninin parçaları</text>

      <rect class="n-plain" x="10" y="30" width="230" height="34" rx="6" />
      <text class="t-xs t-mono" x="125" y="47">"passage: "</text>

      <rect class="n-info" x="10" y="74" width="230" height="34" rx="6" />
      <text class="t-xs t-on-info" x="125" y="91">Masraf politikası &gt; Ekipman</text>

      <rect class="n" x="10" y="118" width="230" height="48" rx="6" />
      <text class="t-xs" x="125" y="134">Bu tutar yılda en fazla</text>
      <text class="t-xs" x="125" y="150">3.000 TL'dir ve fatura ile ödenir.</text>

      <path class="l l-thin" d="M240 47 L266 86" marker-end="url(#r02k-ah)" />
      <path class="l l-thin" d="M240 91 H266" marker-end="url(#r02k-ah)" />
      <path class="l l-thin" d="M240 138 L266 100" marker-end="url(#r02k-ah)" />

      <rect class="n-accent" x="270" y="66" width="120" height="50" rx="8" />
      <text class="t-sm t-b t-on-accent" x="330" y="84">Gömme metni</text>
      <text class="t-xs t-on-accent" x="330" y="102">üçü birlikte</text>

      <path class="l" d="M390 91 H416" marker-end="url(#r02k-ah)" />

      <rect class="n-accent" x="420" y="66" width="90" height="50" rx="8" />
      <text class="t-sm t-b t-on-accent" x="465" y="84">Gömme</text>
      <text class="t-sm t-b t-on-accent" x="465" y="102">modeli</text>

      <path class="l" d="M510 80 H526" marker-end="url(#r02k-ah)" />

      <path class="l l-dash" d="M125 166 V196 H516 V98 H526" marker-end="url(#r02k-ah)" />
      <text class="t-xs t-muted" x="320" y="186">gösterim metni: yalnızca parça</text>

      <rect class="n" x="530" y="20" width="180" height="230" rx="8" />
      <text class="t-sm t-b" x="620" y="40">İndeks kaydı</text>
      <text class="t-xs t-mono t-start" x="542" y="64">id: masraf#4</text>
      <text class="t-xs t-start" x="542" y="80">vektör</text>
      <text class="t-xs t-start" x="542" y="98">gösterim metni</text>
      <text class="t-xs t-start" x="542" y="122">model, sürüm, kalıp</text>
      <text class="t-xs t-start" x="542" y="140">parmak izi (özet)</text>
      <text class="t-xs t-start" x="542" y="164">belge, başlık yolu, sıra</text>
      <text class="t-xs t-start" x="542" y="182">yayın tarihi, sürüm</text>
      <text class="t-xs t-b t-start" x="542" y="206">yetki</text>
      <text class="t-xs t-muted t-start" x="542" y="230">her kayıtta, her parçada</text>
    </svg>
  </DiagramFrame>
</template>
