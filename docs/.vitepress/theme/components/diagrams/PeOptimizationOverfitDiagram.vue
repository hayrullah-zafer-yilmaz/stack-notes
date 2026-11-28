<template>
  <DiagramFrame caption="Sayfadaki örneğin gerçek sonuçları. v1 biçim kuralını, v2 kategori tanımlarını ekler ve iki kümede de puan yükselir. v3, geliştirme kümesindeki tek bir hatayı düzeltmek için &quot;'para' geçen her mesaj fatura&quot; kuralını ekler: geliştirme puanı 1,00'e çıkar ama ayrılmış test kümesinde 0,75'e düşer. Bu, prompt'un geliştirme kümesine aşırı uyumudur.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="peg2-title peg2-desc">
      <title id="peg2-title">Geliştirme ve test kümesinde dört prompt sürümünün doğruluğu</title>
      <desc id="peg2-desc">Gruplanmış çubuk grafik. v0: geliştirme 0, test 0. v1: geliştirme 0,71, test 0,75. v2: geliştirme 0,86, test 1,00. v3: geliştirme 1,00, test 0,75. v3 aşırı uyum olarak işaretlidir.</desc>

      <rect class="n-accent" x="90" y="14" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="110" y="21">geliştirme kümesi</text>
      <rect class="n-info" x="230" y="14" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="250" y="21">ayrılmış test kümesi</text>

      <path class="l l-thin l-dash" d="M80 50 H690" />
      <path class="l l-thin l-dash" d="M80 140 H690" />
      <path class="l-axis" d="M80 230 H690" />
      <text class="t-xs t-muted t-end" x="72" y="50">1,0</text>
      <text class="t-xs t-muted t-end" x="72" y="140">0,5</text>
      <text class="t-xs t-muted t-end" x="72" y="230">0</text>

      <rect class="n-accent" x="116" y="228" width="40" height="2" />
      <rect class="n-info" x="164" y="228" width="40" height="2" />
      <text class="t-xs" x="136" y="216">0,00</text>
      <text class="t-xs" x="184" y="216">0,00</text>

      <rect class="n-accent" x="266" y="102" width="40" height="128" />
      <rect class="n-info" x="314" y="95" width="40" height="135" />
      <text class="t-xs" x="286" y="92">0,71</text>
      <text class="t-xs" x="334" y="85">0,75</text>

      <rect class="n-accent" x="416" y="75" width="40" height="155" />
      <rect class="n-info" x="464" y="50" width="40" height="180" />
      <text class="t-xs" x="436" y="65">0,86</text>
      <text class="t-xs" x="484" y="40">1,00</text>

      <rect class="n-accent" x="566" y="50" width="40" height="180" />
      <rect class="n-warn" x="614" y="95" width="40" height="135" />
      <text class="t-xs" x="586" y="40">1,00</text>
      <text class="t-xs t-warn" x="634" y="85">0,75</text>

      <text class="t-sm t-b" x="160" y="248">v0</text>
      <text class="t-xs t-muted" x="160" y="264">biçim kuralı yok</text>
      <text class="t-sm t-b" x="310" y="248">v1</text>
      <text class="t-xs t-muted" x="310" y="264">+ biçim kuralı</text>
      <text class="t-sm t-b" x="460" y="248">v2</text>
      <text class="t-xs t-muted" x="460" y="264">+ kategori tanımları</text>
      <text class="t-sm t-b t-warn" x="610" y="248">v3</text>
      <text class="t-xs t-warn" x="610" y="264">+ "para" kuralı: aşırı uyum</text>
    </svg>
  </DiagramFrame>
</template>
