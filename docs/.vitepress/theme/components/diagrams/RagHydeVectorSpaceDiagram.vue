<template>
  <DiagramFrame caption="Vektör uzayında HyDE (iki boyutlu bir temsil, ölçeksiz). Soru vektörü cevap parçalarından uzakta, yüzeyden benzeyen parçaların arasına düşer. Varsayımsal belgeler cevap parçalarına benzer biçimde yazıldığı için onların yanına düşer ve ortalamaları aramayı doğru bölgeye taşır. Model soruyu yanlış anlarsa varsayımsal belge başka bir kümeye düşer ve arama oraya gider.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r08d-title r08d-desc">
      <title id="r08d-title">Soru vektörü, varsayımsal belgeler ve gerçek parçalar</title>
      <desc id="r08d-desc">Üç kesikli küme: sağda yıllık izin parçaları (p1 ve p4), sol üstte erişim izinleri parçası (p2), sol altta otel ve tatil parçası (p3). Soru noktası soldadır ve p2 ile p3 arasında kalır. Sağdaki kümede iki varsayımsal belge noktası ve onların ortalaması vardır; sorudan ortalamaya HyDE etiketli bir ok gider. Sorudan p2 kümesine giden kesikli kırmızı ok, yanlış yorumlanmış bir varsayımsal belgeyi gösterir.</desc>
      <defs>
        <marker id="r08d-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="r08d-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <ellipse class="n-ghost" cx="540" cy="160" rx="150" ry="80" />
      <text class="t-sm t-b" x="540" y="98">yıllık izin parçaları</text>
      <circle class="dot" cx="600" cy="170" r="6" />
      <text class="t-xs t-mono t-start" x="610" y="170">p1</text>
      <circle class="dot" cx="490" cy="200" r="6" />
      <text class="t-xs t-mono t-start" x="500" y="200">p4</text>

      <circle class="dot" cx="575" cy="140" r="4" />
      <circle class="dot" cx="620" cy="130" r="4" />
      <text class="t-xs t-muted t-start" x="630" y="128">varsayımsal</text>
      <circle class="dot-accent" cx="597" cy="140" r="6" />
      <text class="t-xs t-b t-accent" x="560" y="122">ortalama</text>

      <ellipse class="n-ghost" cx="250" cy="70" rx="120" ry="44" />
      <text class="t-sm t-b" x="250" y="46">erişim izinleri</text>
      <circle class="dot" cx="260" cy="80" r="6" />
      <text class="t-xs t-mono t-start" x="270" y="80">p2</text>

      <ellipse class="n-ghost" cx="230" cy="245" rx="120" ry="40" />
      <text class="t-sm t-b" x="230" y="225">otel ve tatil</text>
      <circle class="dot" cx="240" cy="255" r="6" />
      <text class="t-xs t-mono t-start" x="250" y="255">p3</text>

      <circle class="dot-accent" cx="110" cy="160" r="7" />
      <text class="t-sm t-b" x="110" y="184">soru</text>

      <path class="l-accent" d="M118 158 L586 141" marker-end="url(#r08d-ah)" />
      <text class="t-xs t-b t-accent" x="360" y="138">HyDE</text>

      <path class="l-danger l-dash" d="M116 153 L222 92" marker-end="url(#r08d-ahd)" />
      <text class="t-xs t-danger t-start" x="40" y="112">yanlış yorum</text>
    </svg>
  </DiagramFrame>
</template>
