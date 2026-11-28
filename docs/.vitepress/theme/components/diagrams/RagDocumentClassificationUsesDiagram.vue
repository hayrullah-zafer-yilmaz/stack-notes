<template>
  <DiagramFrame caption="Bir belgeye verilen etiketlerin RAG hattında kullanıldığı beş yer. Tür ve konu, sorgunun hangi indekse gideceğini, hangi filtrelerin uygulanacağını ve belgenin nasıl parçalanacağını belirler. Gizlilik düzeyi belgenin hangi indekse alınacağına karar verir. Değerlendirme sonuçları türe göre kırılarak zayıf kalan belge türleri bulunur.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r04i-title r04i-desc">
      <title id="r04i-title">Belge etiketlerinin RAG hattındaki kullanımları</title>
      <desc id="r04i-desc">Ortada etiketlenmiş belge kutusu: tür, konu, gizlilik, dil. Soldaki üç kutu: yönlendirme (türe göre indeks seçimi, 17.57), filtre (yalnız yönetmelikler, 17.61), parçalama (türe göre reçete, 17.27 ve 17.33). Sağdaki iki kutu: güvenlik (gizli belge ayrı indekse ya da hiç indekslenmez), değerlendirme (türe göre kırılım, 17.96). Ortadan her kutuya bir ok gider.</desc>
      <defs>
        <marker id="r04i-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="270" y="110" width="180" height="80" rx="8" />
      <text class="t-sm t-b t-on-accent" x="360" y="132">Etiketli belge</text>
      <text class="t-xs t-on-accent" x="360" y="154">tür · konu</text>
      <text class="t-xs t-on-accent" x="360" y="172">gizlilik · dil</text>

      <rect class="n-info" x="20" y="20" width="200" height="70" rx="8" />
      <text class="t-sm t-b t-on-info" x="120" y="40">Yönlendirme</text>
      <text class="t-xs t-on-info" x="120" y="60">türe göre indeks seçimi</text>
      <text class="t-xs t-on-info" x="120" y="76">17.57</text>

      <rect class="n-info" x="20" y="115" width="200" height="70" rx="8" />
      <text class="t-sm t-b t-on-info" x="120" y="135">Filtre</text>
      <text class="t-xs t-on-info" x="120" y="155">yalnız yönetmelikler</text>
      <text class="t-xs t-on-info" x="120" y="171">17.61</text>

      <rect class="n-info" x="20" y="210" width="200" height="70" rx="8" />
      <text class="t-sm t-b t-on-info" x="120" y="230">Parçalama</text>
      <text class="t-xs t-on-info" x="120" y="250">türe göre reçete</text>
      <text class="t-xs t-on-info" x="120" y="266">17.27, 17.33</text>

      <rect class="n-danger" x="500" y="50" width="200" height="80" rx="8" />
      <text class="t-sm t-b t-on-danger" x="600" y="72">Güvenlik</text>
      <text class="t-xs t-on-danger" x="600" y="94">gizli belge ayrı indekse</text>
      <text class="t-xs t-on-danger" x="600" y="110">ya da hiç indekslenmez</text>

      <rect class="n-tip" x="500" y="170" width="200" height="80" rx="8" />
      <text class="t-sm t-b t-on-tip" x="600" y="192">Değerlendirme</text>
      <text class="t-xs t-on-tip" x="600" y="214">türe göre kırılım</text>
      <text class="t-xs t-on-tip" x="600" y="230">17.96</text>

      <path class="l" d="M270 128 L224 70" marker-end="url(#r04i-ah)" />
      <path class="l" d="M270 150 H224" marker-end="url(#r04i-ah)" />
      <path class="l" d="M270 172 L224 230" marker-end="url(#r04i-ah)" />
      <path class="l" d="M450 132 L496 100" marker-end="url(#r04i-ah)" />
      <path class="l" d="M450 168 L496 200" marker-end="url(#r04i-ah)" />
    </svg>
  </DiagramFrame>
</template>
