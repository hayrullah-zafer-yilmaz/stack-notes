<template>
  <DiagramFrame caption="Öğrenilmiş seyrek bir modelin (SPLADE tarzı) bir belge için üretebileceği terim ağırlıkları; sayılar sayfadaki oyuncak koddan gelir. Mavi çubuklar belgede gerçekten geçen terimlerdir. Yeşil çubuklar genişletme terimleridir: belgede yazmazlar, ama model onları anlamca ilgili bulup ağırlık vermiştir. 'otomobil kira' sorgusu bu yüzden belgeyle eşleşir, oysa BM25 için ortak hiçbir sözcük yoktur.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="vcf4-title vcf4-desc">
      <title id="vcf4-title">Öğrenilmiş seyrek vektörde genişletme terimleri</title>
      <desc id="vcf4-desc">Belge metni: araba kiralama fiyatları. Altında on terimin yatay ağırlık çubukları büyükten küçüğe sıralı: araba 1,41, kiralama 1,34, fiyat 1,25 belgede geçen terimlerdir. Otomobil 1,16, kira 1,10, araç 1,06, ücret 0,96, ucuz 0,34, ev 0,26 ve satış 0,10 genişletme terimleridir. Otomobil ve kira, sorgu terimi olarak işaretlenmiştir.</desc>

      <rect class="n-strong" x="170" y="12" width="380" height="34" rx="6" />
      <text class="t-sm t-b" x="360" y="29">Belge: "Araba kiralama fiyatları"</text>

      <text class="t-sm t-mono t-end" x="150" y="74">araba</text>
      <rect class="n-info" x="160" y="64" width="282" height="20" rx="3" />
      <text class="t-xs t-mono t-start" x="450" y="74">1,41</text>

      <text class="t-sm t-mono t-end" x="150" y="100">kiralama</text>
      <rect class="n-info" x="160" y="90" width="268" height="20" rx="3" />
      <text class="t-xs t-mono t-start" x="436" y="100">1,34</text>

      <text class="t-sm t-mono t-end" x="150" y="126">fiyat</text>
      <rect class="n-info" x="160" y="116" width="250" height="20" rx="3" />
      <text class="t-xs t-mono t-start" x="418" y="126">1,25</text>

      <text class="t-sm t-mono t-b t-end t-accent" x="150" y="152">otomobil</text>
      <rect class="n-tip" x="160" y="142" width="232" height="20" rx="3" />
      <text class="t-xs t-mono t-start" x="400" y="152">1,16</text>
      <text class="t-xs t-b t-start t-accent" x="460" y="152">← sorgu terimi</text>

      <text class="t-sm t-mono t-b t-end t-accent" x="150" y="178">kira</text>
      <rect class="n-tip" x="160" y="168" width="220" height="20" rx="3" />
      <text class="t-xs t-mono t-start" x="388" y="178">1,10</text>
      <text class="t-xs t-b t-start t-accent" x="460" y="178">← sorgu terimi</text>

      <text class="t-sm t-mono t-end" x="150" y="204">araç</text>
      <rect class="n-tip" x="160" y="194" width="212" height="20" rx="3" />
      <text class="t-xs t-mono t-start" x="380" y="204">1,06</text>

      <text class="t-sm t-mono t-end" x="150" y="230">ücret</text>
      <rect class="n-tip" x="160" y="220" width="192" height="20" rx="3" />
      <text class="t-xs t-mono t-start" x="360" y="230">0,96</text>

      <text class="t-sm t-mono t-end" x="150" y="256">ucuz</text>
      <rect class="n-tip" x="160" y="246" width="68" height="20" rx="3" />
      <text class="t-xs t-mono t-start" x="236" y="256">0,34</text>

      <text class="t-sm t-mono t-end" x="150" y="282">ev</text>
      <rect class="n-tip" x="160" y="272" width="52" height="20" rx="3" />
      <text class="t-xs t-mono t-start" x="220" y="282">0,26</text>

      <text class="t-sm t-mono t-end" x="150" y="308">satış</text>
      <rect class="n-tip" x="160" y="298" width="20" height="20" rx="3" />
      <text class="t-xs t-mono t-start" x="188" y="308">0,10</text>

      <rect class="n-info" x="560" y="250" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="580" y="257">belgede geçen</text>
      <rect class="n-tip" x="560" y="274" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="580" y="281">genişletme</text>
    </svg>
  </DiagramFrame>
</template>
