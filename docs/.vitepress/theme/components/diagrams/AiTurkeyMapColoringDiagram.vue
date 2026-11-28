<template>
  <DiagramFrame caption="Türkiye'nin yedi coğrafi bölgesinin kısıt grafı. Her kutu bir değişken, her çizgi bir kısıttır: çizgiyle bağlı iki bölge aynı renge boyanamaz. Kutuların renkleri, geri izleme aramasının dört renkle bulduğu çözümü gösterir. İç Anadolu'nun çevresindeki beş bölge kendi aralarında bir halka oluşturur.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="yzf1-title yzf1-desc">
      <title id="yzf1-title">Türkiye'nin bölgeleri için kısıt grafı ve dört renkli çözüm</title>
      <desc id="yzf1-desc">Yedi kutu Türkiye'nin bölgelerini kabaca coğrafi konumlarına göre gösterir. Marmara sol üstte, Karadeniz üst ortada, Ege solda, İç Anadolu ortada, Akdeniz alt ortada, Doğu Anadolu sağda, Güneydoğu Anadolu sağ altta durur. On iki çizgi komşu bölgeleri bağlar. İç Anadolu beş bölgeye bağlıdır. Çözümde Marmara ve Akdeniz kırmızı, Ege, Karadeniz ve Güneydoğu yeşil, İç Anadolu mavi, Doğu Anadolu sarıdır.</desc>

      <path class="l" d="M100 70 L390 60" />
      <path class="l" d="M100 70 L330 170" />
      <path class="l" d="M100 70 L100 200" />
      <path class="l" d="M100 200 L330 170" />
      <path class="l" d="M100 200 L300 280" />
      <path class="l" d="M300 280 L330 170" />
      <path class="l" d="M300 280 L600 150" />
      <path class="l" d="M300 280 L600 280" />
      <path class="l" d="M330 170 L390 60" />
      <path class="l" d="M330 170 L600 150" />
      <path class="l" d="M390 60 L600 150" />
      <path class="l" d="M600 150 L600 280" />

      <rect class="n-danger" x="20" y="47" width="160" height="46" rx="6" />
      <text class="t-b t-on-danger" x="100" y="63">Marmara</text>
      <text class="t-xs t-on-danger" x="100" y="81">kırmızı</text>

      <rect class="n-tip" x="310" y="37" width="160" height="46" rx="6" />
      <text class="t-b t-on-tip" x="390" y="53">Karadeniz</text>
      <text class="t-xs t-on-tip" x="390" y="71">yeşil</text>

      <rect class="n-tip" x="20" y="177" width="160" height="46" rx="6" />
      <text class="t-b t-on-tip" x="100" y="193">Ege</text>
      <text class="t-xs t-on-tip" x="100" y="211">yeşil</text>

      <rect class="n-info" x="250" y="147" width="160" height="46" rx="6" />
      <text class="t-b t-on-info" x="330" y="163">İç Anadolu</text>
      <text class="t-xs t-on-info" x="330" y="181">mavi · 5 komşu</text>

      <rect class="n-danger" x="220" y="257" width="160" height="46" rx="6" />
      <text class="t-b t-on-danger" x="300" y="273">Akdeniz</text>
      <text class="t-xs t-on-danger" x="300" y="291">kırmızı</text>

      <rect class="n-warn" x="520" y="127" width="160" height="46" rx="6" />
      <text class="t-b t-on-warn" x="600" y="143">Doğu Anadolu</text>
      <text class="t-xs t-on-warn" x="600" y="161">sarı</text>

      <rect class="n-tip" x="520" y="257" width="180" height="46" rx="6" />
      <text class="t-b t-on-tip" x="610" y="273">Güneydoğu Anadolu</text>
      <text class="t-xs t-on-tip" x="610" y="291">yeşil</text>
    </svg>
  </DiagramFrame>
</template>
