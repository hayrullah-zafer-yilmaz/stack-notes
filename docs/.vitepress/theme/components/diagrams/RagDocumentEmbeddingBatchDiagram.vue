<template>
  <DiagramFrame caption="Belge gömme hattı her çalıştırmada yalnızca değişen parçaları modele gönderir. Parmak izi aynı olan parça atlanır. Değişenler, sağlayıcının istek başına girdi ve token sınırlarına uyan gruplar halinde gönderilir; başarısız bir istek tekrar denenir. Model, sürüm ya da kalıp değişirse bütün parmak izleri değişir ve bu artık bir yeniden indekslemedir.">
    <svg viewBox="0 0 720 210" role="img" aria-labelledby="r02l-title r02l-desc">
      <title id="r02l-title">Parmak izi, batch ve indeks</title>
      <desc id="r02l-desc">Soldan sağa: parçalar, parmak izi aynı mı kararı, batch kur, gömme API'si ve indeks. Karar evet ise yukarıdaki atla kutusuna gidilir. Hayır ise batch kur kutusuna gidilir. Altta iki uyarı satırı: model, sürüm ya da kalıp değişirse bütün parçalar yeniden gömülür; eski ve yeni vektörler aynı indekste karışmamalı.</desc>
      <defs>
        <marker id="r02l-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="80" width="90" height="50" rx="8" />
      <text class="t-sm t-b" x="55" y="98">Parçalar</text>
      <text class="t-xs t-muted" x="55" y="116">metin + üst veri</text>
      <path class="l" d="M100 105 H116" marker-end="url(#r02l-ah)" />

      <rect class="n-warn" x="120" y="80" width="140" height="50" rx="8" />
      <text class="t-sm t-b t-on-warn" x="190" y="105">Parmak izi aynı mı?</text>

      <path class="l" d="M190 80 V54" marker-end="url(#r02l-ah)" />
      <text class="t-xs t-b t-tip t-start" x="198" y="68">evet</text>
      <rect class="n-plain" x="150" y="14" width="80" height="36" rx="8" />
      <text class="t-sm t-b" x="190" y="32">Atla</text>

      <path class="l" d="M260 105 H286" marker-end="url(#r02l-ah)" />
      <text class="t-xs t-b t-warn" x="273" y="94">hayır</text>

      <rect class="n-info" x="290" y="80" width="150" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="365" y="98">Batch kur</text>
      <text class="t-xs t-on-info" x="365" y="116">girdi ve token sınırı</text>
      <path class="l" d="M440 105 H456" marker-end="url(#r02l-ah)" />

      <rect class="n-accent" x="460" y="80" width="110" height="50" rx="8" />
      <text class="t-sm t-b t-on-accent" x="515" y="98">Gömme API'si</text>
      <text class="t-xs t-on-accent" x="515" y="116">hata: tekrar dene</text>
      <path class="l" d="M570 105 H586" marker-end="url(#r02l-ah)" />

      <rect class="n-tip" x="590" y="80" width="120" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="650" y="98">İndeks</text>
      <text class="t-xs t-on-tip" x="650" y="116">iz, vektör, model</text>

      <text class="t-xs t-warn" x="360" y="168">Model, sürüm ya da kalıp değişirse bütün parmak izleri değişir ve bütün parçalar yeniden gömülür.</text>
      <text class="t-xs t-muted" x="360" y="190">Bu bir yeniden indekslemedir: eski ve yeni vektörler aynı indekste karışmamalı.</text>
    </svg>
  </DiagramFrame>
</template>
