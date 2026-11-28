<template>
  <DiagramFrame caption="Sayfayı görüntü olarak aramak. Bir görüntü-dil modeli sayfayı küçük karelere (yamalara) böler ve her yama için bir vektör üretir; ColPali'de bu yaklaşık 1030 vektör, her biri 128 boyuttur. Sorgunun her token'ı da bir vektördür. Geç etkileşimde (MaxSim) her sorgu token'ı sayfadaki en benzer yamayı seçer ve bu en büyük benzerlikler toplanır. Sayfanın küçük bir köşesindeki tablo, ortalamada kaybolmadan puana girer. Sağdaki puanlar sayfadaki Python örneğinden alındı.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r11f-title r11f-desc">
      <title id="r11f-title">Yama vektörleri ve MaxSim puanı</title>
      <desc id="r11f-desc">Solda dört sütun ve beş satırlık yamalara bölünmüş bir sayfa var; dördüncü satırın iki yaması küçük bir tablo olarak vurgulanmış. Üstte VLM kodlayıcı kutusu, yama başına bir vektör üretildiğini söylüyor. Sağda üç sorgu token'ı var: 2024, gelir ve tablosu. Her token'dan tablo yamalarına bir çizgi gidiyor ve yanında en büyük benzerlik yazıyor: 0,60, 0,60 ve 0,53. Altta toplam puanın 1,73 olduğu ve MaxSim kuralı yazıyor.</desc>

      <rect class="n-plain" x="40" y="40" width="160" height="200" rx="4" />
      <path class="l l-thin" d="M80 40 V240 M120 40 V240 M160 40 V240 M40 80 H200 M40 120 H200 M40 160 H200 M40 200 H200" />
      <text class="t-xs t-muted" x="60" y="64">metin</text>
      <text class="t-xs t-muted" x="180" y="64">metin</text>
      <text class="t-xs t-muted" x="100" y="144">metin</text>
      <rect class="n-accent" x="120" y="160" width="80" height="40" />
      <text class="t-xs t-b t-on-accent" x="160" y="184">tablo</text>
      <text class="t-xs t-muted" x="120" y="258">rapor s.7, yamalara bölünmüş</text>

      <rect class="n-info" x="250" y="14" width="200" height="50" rx="8" />
      <text class="t-xs t-b t-on-info" x="350" y="34">VLM kodlayıcı</text>
      <text class="t-xs t-on-info" x="350" y="52">yama başına bir vektör</text>
      <path class="l l-thin l-dash" d="M200 60 L248 40" />

      <rect class="n-strong" x="480" y="60" width="96" height="32" rx="6" />
      <text class="t-sm t-mono" x="528" y="81">2024</text>
      <rect class="n-strong" x="480" y="120" width="96" height="32" rx="6" />
      <text class="t-sm t-mono" x="528" y="141">gelir</text>
      <rect class="n-strong" x="480" y="180" width="96" height="32" rx="6" />
      <text class="t-sm t-mono" x="528" y="201">tablosu</text>
      <text class="t-xs t-b" x="528" y="44">sorgu token'ları</text>

      <path class="l-accent" d="M480 76 L192 172" />
      <path class="l-accent" d="M480 136 L176 180" />
      <path class="l-accent" d="M480 196 L184 192" />

      <text class="t-sm t-mono t-accent t-start" x="590" y="81">en çok 0,60</text>
      <text class="t-sm t-mono t-accent t-start" x="590" y="141">en çok 0,60</text>
      <text class="t-sm t-mono t-accent t-start" x="590" y="201">en çok 0,53</text>
      <text class="t-sm t-b t-start" x="590" y="240">toplam 1,73</text>

      <text class="t-xs t-muted" x="400" y="276">MaxSim: her sorgu token'ı en benzer yamayı seçer, seçilen benzerlikler toplanır</text>
    </svg>
  </DiagramFrame>
</template>
