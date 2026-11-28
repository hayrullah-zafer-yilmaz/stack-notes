<template>
  <DiagramFrame caption="Aynı PDF için iki indeksleme hattı. Üstteki metin hattı sayfanın düzenini çözümler, OCR çalıştırır, şekillere altyazı yazar ve metni parçalayıp vektöre çevirir; her adım hata ekleyebilir. Alttaki görüntü hattı sayfayı bir görüntü olarak bir görüntü-dil modeline verir ve doğrudan sayfa vektörleri üretir. ColPali makalesindeki ölçüme göre metin hattı sayfa başına yaklaşık 7,22 saniye, ColPali'nin sayfa kodlaması 0,39 saniye sürdü. Cevap aşamasında getirilen sayfa görüntüleri yine bir görüntü-dil modeline verilir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r11g-title r11g-desc">
      <title id="r11g-title">Metne çevirerek indeksleme ve sayfayı görüntü olarak indeksleme</title>
      <desc id="r11g-desc">Solda PDF kutusu. Üst yol: düzen analizi ve OCR, şekillere altyazı, parçalama ve metin gömme, metin indeksi; altında sayfa başına yaklaşık 7,22 saniye yazıyor. Alt yol: sayfayı görüntüye çevirme, VLM kodlayıcı, çok vektörlü sayfa indeksi; altında sayfa başına 0,39 saniye yazıyor. En altta, cevap için sayfa görüntülerini okuyan bir görüntü-dil modeli kutusu var.</desc>
      <defs>
        <marker id="r11g-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="14" y="70" width="70" height="70" rx="8" />
      <text class="t-sm t-b" x="49" y="110">PDF</text>

      <path class="l" d="M84 90 L114 52" marker-end="url(#r11g-ah)" />
      <rect class="n-warn" x="118" y="30" width="130" height="44" rx="8" />
      <text class="t-xs t-on-warn" x="183" y="49">düzen analizi</text>
      <text class="t-xs t-on-warn" x="183" y="64">ve OCR</text>
      <path class="l" d="M248 52 H268" marker-end="url(#r11g-ah)" />
      <rect class="n-warn" x="272" y="30" width="130" height="44" rx="8" />
      <text class="t-xs t-on-warn" x="337" y="49">şekillere</text>
      <text class="t-xs t-on-warn" x="337" y="64">altyazı</text>
      <path class="l" d="M402 52 H422" marker-end="url(#r11g-ah)" />
      <rect class="n-warn" x="426" y="30" width="130" height="44" rx="8" />
      <text class="t-xs t-on-warn" x="491" y="49">parçala ve</text>
      <text class="t-xs t-on-warn" x="491" y="64">metin gömme</text>
      <path class="l" d="M556 52 H576" marker-end="url(#r11g-ah)" />
      <rect class="n" x="580" y="30" width="126" height="44" rx="8" />
      <text class="t-xs" x="643" y="56">metin indeksi</text>
      <text class="t-xs t-warn" x="337" y="92">~7,22 sn/sayfa, her adım hata ekleyebilir</text>

      <path class="l" d="M84 120 L114 158" marker-end="url(#r11g-ah)" />
      <rect class="n-accent" x="118" y="136" width="130" height="44" rx="8" />
      <text class="t-xs t-on-accent" x="183" y="155">sayfayı</text>
      <text class="t-xs t-on-accent" x="183" y="170">görüntüye çevir</text>
      <path class="l" d="M248 158 H268" marker-end="url(#r11g-ah)" />
      <rect class="n-accent" x="272" y="136" width="284" height="44" rx="8" />
      <text class="t-xs t-b t-on-accent" x="414" y="155">VLM kodlayıcı (ColPali)</text>
      <text class="t-xs t-on-accent" x="414" y="170">yama başına bir vektör</text>
      <path class="l" d="M556 158 H576" marker-end="url(#r11g-ah)" />
      <rect class="n" x="580" y="136" width="126" height="44" rx="8" />
      <text class="t-xs" x="643" y="155">çok vektörlü</text>
      <text class="t-xs" x="643" y="170">sayfa indeksi</text>
      <text class="t-xs t-accent" x="414" y="198">0,39 sn/sayfa</text>

      <rect class="n-tip" x="256" y="212" width="316" height="30" rx="8" />
      <text class="t-xs t-b t-on-tip" x="414" y="231">cevap: VLM sayfa görüntülerini okur (VisRAG)</text>
      <path class="l l-thin l-dash" d="M643 180 V227 H576" marker-end="url(#r11g-ah)" />
    </svg>
  </DiagramFrame>
</template>
