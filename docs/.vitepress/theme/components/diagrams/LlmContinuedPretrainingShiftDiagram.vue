<template>
  <DiagramFrame caption="Oyuncak bigram modelinde 'yüksek' kelimesinden sonra gelme olasılıkları. Genel metinle ön eğitimden sonra model yalnızca bina, dağ ve ses kelimelerini tanır. Sağlık metniyle eğitime devam edince tansiyon, ateş ve şeker de olasılık kazanır, eski kelimelerin payı küçülür. Sayılar sayfadaki Python örneğinin çıktısıdır.">
    <svg viewBox="0 0 720 266" role="img" aria-labelledby="lmm4-title lmm4-desc">
      <title id="lmm4-title">Sürdürülen ön eğitimden önce ve sonra sonraki kelime olasılıkları</title>
      <desc id="lmm4-desc">Altı kelime için gruplanmış çubuklar: bina, dağ, ses, tansiyon, ateş, şeker. Ön eğitimden sonra bina 0.50, dağ 0.33, ses 0.17, diğerleri 0. Alan metniyle devam edince bina 0.25, dağ 0.17, ses 0.08, tansiyon 0.25, ateş 0.17, şeker 0.08.</desc>

      <rect class="n-strong" x="90" y="22" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="110" y="29">ön eğitimden sonra</text>
      <rect class="n-info" x="250" y="22" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="270" y="29">alan metniyle devam edince</text>
      <text class="t-xs t-muted t-end" x="700" y="29">P(sonraki kelime | yüksek)</text>

      <path class="l-axis" d="M80 230 H700" />
      <rect class="n-strong" x="96" y="70.0" width="36" height="160.0" rx="2" />
      <text class="t-xs" x="114" y="60.0">0.50</text>
      <rect class="n-info" x="140" y="150.0" width="36" height="80.0" rx="2" />
      <text class="t-xs" x="158" y="140.0">0.25</text>
      <text class="t-sm t-b" x="136" y="248">bina</text>
      <rect class="n-strong" x="198" y="124.4" width="36" height="105.6" rx="2" />
      <text class="t-xs" x="216" y="114.4">0.33</text>
      <rect class="n-info" x="242" y="175.6" width="36" height="54.4" rx="2" />
      <text class="t-xs" x="260" y="165.6">0.17</text>
      <text class="t-sm t-b" x="238" y="248">dağ</text>
      <rect class="n-strong" x="300" y="175.6" width="36" height="54.4" rx="2" />
      <text class="t-xs" x="318" y="165.6">0.17</text>
      <rect class="n-info" x="344" y="204.4" width="36" height="25.6" rx="2" />
      <text class="t-xs" x="362" y="194.4">0.08</text>
      <text class="t-sm t-b" x="340" y="248">ses</text>
      <text class="t-xs" x="420" y="220.0">0.00</text>
      <rect class="n-info" x="446" y="150.0" width="36" height="80.0" rx="2" />
      <text class="t-xs" x="464" y="140.0">0.25</text>
      <text class="t-sm t-b" x="442" y="248">tansiyon</text>
      <text class="t-xs" x="522" y="220.0">0.00</text>
      <rect class="n-info" x="548" y="175.6" width="36" height="54.4" rx="2" />
      <text class="t-xs" x="566" y="165.6">0.17</text>
      <text class="t-sm t-b" x="544" y="248">ateş</text>
      <text class="t-xs" x="624" y="220.0">0.00</text>
      <rect class="n-info" x="650" y="204.4" width="36" height="25.6" rx="2" />
      <text class="t-xs" x="668" y="194.4">0.08</text>
      <text class="t-sm t-b" x="646" y="248">şeker</text>
    </svg>
  </DiagramFrame>
</template>
