<template>
  <DiagramFrame caption="Kendi sorgusunu kuran getirmede model soruyu iki parçaya ayırır. Koşul bildiren ifadeler (İK'nın, 2024'ten beri) üst veri filtresine dönüşür ve vektör deposunun filtresine gider. İçerikle ilgili kısım (uzaktan çalışma politikası) anlamsal sorgu olur ve vektör aramasında kullanılır. Koşul sözcükleri sorguda bırakılmaz.">
    <svg viewBox="0 0 720 220" role="img" aria-labelledby="r08g-title r08g-desc">
      <title id="r08g-title">Bir soruyu filtreye ve anlamsal sorguya ayırmak</title>
      <desc id="r08g-desc">Üstte soru üç parçaya bölünmüş: İK'nın, 2024'ten beri yayımladığı, uzaktan çalışma politikası. İlk iki parçadan aşağı inen oklar birim eşittir ik ve yıl büyük eşit 2024 koşullarına gider; bu iki koşul üst veri filtresi olarak işaretlenmiştir. Üçüncü parçadan inen ok, anlamsal sorgu kutusuna gider ve vektör aramasında kullanılır.</desc>
      <defs>
        <marker id="r08g-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted t-start" x="40" y="16">soru</text>
      <rect class="n-plain" x="40" y="28" width="90" height="40" rx="6" />
      <text class="t-sm t-b" x="85" y="48">İK'nın</text>
      <rect class="n-plain" x="140" y="28" width="200" height="40" rx="6" />
      <text class="t-sm t-b" x="240" y="48">2024'ten beri yayımladığı</text>
      <rect class="n-plain" x="350" y="28" width="330" height="40" rx="6" />
      <text class="t-sm t-b" x="515" y="48">uzaktan çalışma politikası</text>

      <path class="l" d="M85 68 V104" marker-end="url(#r08g-ah)" />
      <path class="l" d="M240 68 V104" marker-end="url(#r08g-ah)" />
      <path class="l" d="M515 68 V104" marker-end="url(#r08g-ah)" />

      <rect class="n-warn" x="40" y="108" width="90" height="44" rx="6" />
      <text class="t-sm t-mono t-on-warn" x="85" y="130">birim = ik</text>
      <rect class="n-warn" x="140" y="108" width="200" height="44" rx="6" />
      <text class="t-sm t-mono t-on-warn" x="240" y="130">yil ≥ 2024</text>
      <rect class="n-info" x="350" y="108" width="330" height="44" rx="6" />
      <text class="t-sm t-on-info" x="515" y="130">sorgu: uzaktan çalışma politikası</text>

      <path class="l-warn" d="M40 168 H340" />
      <path class="l-warn" d="M40 162 V168 M340 162 V168" />
      <text class="t-sm t-b t-warn" x="190" y="188">üst veri filtresi → filtreli arama</text>
      <path class="l-info" d="M350 168 H680" />
      <path class="l-info" d="M350 162 V168 M680 162 V168" />
      <text class="t-sm t-b t-info" x="515" y="188">anlamsal sorgu → vektör araması</text>
    </svg>
  </DiagramFrame>
</template>
