<template>
  <DiagramFrame caption="Dört temel fikir. Düz indeks sorguyu bütün vektörlerle karşılaştırır. Küme tabanlı indeks (IVF) vektörleri gruplara ayırır ve yalnızca sorguya yakın gruplara bakar. Çizge tabanlı indeks (HNSW) komşuları birbirine bağlar ve sorguya doğru komşudan komşuya yürür. Nicemleme vektörü kısa kodlara sıkıştırır. Gerçek indeksler bu fikirleri çoğu zaman birleştirir.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="vce4-title vce4-desc">
      <title id="vce4-title">Vektör indekslerinin dört temel fikri</title>
      <desc id="vce4-desc">Dört panel. Düz indekste sorgu noktasından bütün noktalara çizgi gider. IVF'de noktalar üç kümeye ayrılmış, yalnızca sorgunun bulunduğu küme vurgulanmış. HNSW'de noktalar kenarlarla bağlı ve bir ok yolu sorguya doğru ilerliyor. Nicemlemede uzun bir vektör dört parçaya bölünüp her parça tek bir küçük koda çevriliyor.</desc>
      <defs>
        <marker id="vce4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vce4-ahm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="20" width="165" height="230" rx="8" />
      <text class="t-sm t-b" x="102" y="42">Düz indeks</text>
      <path class="l l-thin" d="M102 140 L45 100 M102 140 L75 100 M102 140 L130 100 M102 140 L160 100 M102 140 L45 140 M102 140 L75 140 M102 140 L130 140 M102 140 L160 140 M102 140 L45 180 M102 140 L75 180 M102 140 L130 180 M102 140 L160 180" />
      <circle class="dot" cx="45" cy="100" r="5" />
      <circle class="dot" cx="75" cy="100" r="5" />
      <circle class="dot" cx="130" cy="100" r="5" />
      <circle class="dot" cx="160" cy="100" r="5" />
      <circle class="dot" cx="45" cy="140" r="5" />
      <circle class="dot" cx="75" cy="140" r="5" />
      <circle class="dot" cx="130" cy="140" r="5" />
      <circle class="dot" cx="160" cy="140" r="5" />
      <circle class="dot" cx="45" cy="180" r="5" />
      <circle class="dot" cx="75" cy="180" r="5" />
      <circle class="dot" cx="130" cy="180" r="5" />
      <circle class="dot" cx="160" cy="180" r="5" />
      <circle class="dot-accent" cx="102" cy="140" r="6" />
      <text class="t-xs t-muted" x="102" y="216">bütün vektörlere bak</text>
      <text class="t-xs t-muted" x="102" y="234">kesin, ama yavaş</text>

      <rect class="n" x="195" y="20" width="165" height="230" rx="8" />
      <text class="t-sm t-b" x="277" y="42">Kümeler (IVF)</text>
      <circle class="l-accent" cx="235" cy="105" r="30" />
      <circle class="n-ghost" cx="322" cy="112" r="30" />
      <circle class="n-ghost" cx="275" cy="175" r="28" />
      <circle class="dot" cx="222" cy="95" r="5" />
      <circle class="dot" cx="250" cy="98" r="5" />
      <circle class="dot" cx="228" cy="122" r="5" />
      <circle class="dot" cx="312" cy="100" r="5" />
      <circle class="dot" cx="335" cy="108" r="5" />
      <circle class="dot" cx="318" cy="128" r="5" />
      <circle class="dot" cx="262" cy="168" r="5" />
      <circle class="dot" cx="288" cy="170" r="5" />
      <circle class="dot" cx="272" cy="190" r="5" />
      <circle class="dot-accent" cx="244" cy="114" r="6" />
      <text class="t-xs t-muted" x="277" y="216">yakın kümelere bak</text>
      <text class="t-xs t-muted" x="277" y="234">az karşılaştırma</text>

      <rect class="n" x="370" y="20" width="165" height="230" rx="8" />
      <text class="t-sm t-b" x="452" y="42">Çizge (HNSW)</text>
      <path class="l l-thin" d="M390 105 L425 175 M390 105 L455 95 M425 175 L490 160 M455 95 L490 160 M455 95 L515 105 M490 160 L515 105 M490 160 L505 195 M425 175 L505 195" />
      <path class="l-accent" d="M394 103 L447 96" marker-end="url(#vce4-ah)" />
      <path class="l-accent" d="M458 101 L484 151" marker-end="url(#vce4-ah)" />
      <circle class="dot" cx="390" cy="105" r="5" />
      <circle class="dot" cx="425" cy="175" r="5" />
      <circle class="dot" cx="455" cy="95" r="5" />
      <circle class="dot" cx="490" cy="160" r="5" />
      <circle class="dot" cx="515" cy="105" r="5" />
      <circle class="dot" cx="505" cy="195" r="5" />
      <circle class="dot-accent" cx="508" cy="145" r="6" />
      <text class="t-xs t-muted" x="452" y="216">komşudan komşuya yürü</text>
      <text class="t-xs t-muted" x="452" y="234">hızlı, çizge bellek ister</text>

      <rect class="n" x="545" y="20" width="165" height="230" rx="8" />
      <text class="t-sm t-b" x="627" y="42">Nicemleme (PQ)</text>
      <rect class="n-strong" x="560" y="70" width="135" height="30" rx="4" />
      <path class="l l-thin" d="M594 70 V100 M627 70 V100 M661 70 V100" />
      <text class="t-xs t-mono" x="577" y="85">.12</text>
      <text class="t-xs t-mono" x="610" y="85">.33</text>
      <text class="t-xs t-mono" x="644" y="85">.07</text>
      <text class="t-xs t-mono" x="678" y="85">.81</text>
      <path class="l" d="M577 102 V140" marker-end="url(#vce4-ahm)" />
      <path class="l" d="M610 102 V140" marker-end="url(#vce4-ahm)" />
      <path class="l" d="M644 102 V140" marker-end="url(#vce4-ahm)" />
      <path class="l" d="M678 102 V140" marker-end="url(#vce4-ahm)" />
      <rect class="n-accent" x="560" y="146" width="135" height="30" rx="4" />
      <path class="l l-thin" d="M594 146 V176 M627 146 V176 M661 146 V176" />
      <text class="t-sm t-mono t-on-accent" x="577" y="161">17</text>
      <text class="t-sm t-mono t-on-accent" x="610" y="161">4</text>
      <text class="t-sm t-mono t-on-accent" x="644" y="161">201</text>
      <text class="t-sm t-mono t-on-accent" x="678" y="161">9</text>
      <text class="t-xs t-muted" x="627" y="216">kısa kodlarla karşılaştır</text>
      <text class="t-xs t-muted" x="627" y="234">küçük, biraz kayıplı</text>
    </svg>
  </DiagramFrame>
</template>
