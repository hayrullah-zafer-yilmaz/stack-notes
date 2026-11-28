<template>
  <DiagramFrame caption="Yapay zekanın yaygın uygulama alanları. Her kartta alanın adı, tipik örnekleri ve en çok kullanılan teknik ailesi yer alır. Aynı teknik birçok alanda iş görür: arama hem haritada rota bulur hem lojistikte teslimat sırası planlar.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="yzi1-title yzi1-desc">
      <title id="yzi1-title">Yapay zeka uygulama alanları ve teknikleri</title>
      <desc id="yzi1-desc">İki satır halinde altı kart: sağlık, ulaşım, dil, görüntü, finans, öneri ve arama. Her kartta örnek uygulamalar ve altta kullanılan teknik yazar.</desc>

      <rect class="n-accent" x="15" y="15" width="220" height="115" rx="8" />
      <text class="t-b t-on-accent" x="125" y="40">Sağlık</text>
      <text class="t-sm t-on-accent" x="125" y="66">tıbbi görüntü analizi,</text>
      <text class="t-sm t-on-accent" x="125" y="84">protein yapısı tahmini</text>
      <text class="t-xs t-on-accent" x="125" y="110">derin öğrenme</text>

      <rect class="n-info" x="250" y="15" width="220" height="115" rx="8" />
      <text class="t-b t-on-info" x="360" y="40">Ulaşım</text>
      <text class="t-sm t-on-info" x="360" y="66">rota bulma,</text>
      <text class="t-sm t-on-info" x="360" y="84">sürücüsüz araç</text>
      <text class="t-xs t-on-info" x="360" y="110">arama, algılama, planlama</text>

      <rect class="n-tip" x="485" y="15" width="220" height="115" rx="8" />
      <text class="t-b t-on-tip" x="595" y="40">Dil</text>
      <text class="t-sm t-on-tip" x="595" y="66">makine çevirisi,</text>
      <text class="t-sm t-on-tip" x="595" y="84">sohbet asistanları</text>
      <text class="t-xs t-on-tip" x="595" y="110">büyük dil modelleri (LLM)</text>

      <rect class="n" x="15" y="145" width="220" height="115" rx="8" />
      <text class="t-b" x="125" y="170">Görüntü</text>
      <text class="t-sm" x="125" y="196">yüz tanıma,</text>
      <text class="t-sm" x="125" y="214">fabrikada kalite kontrol</text>
      <text class="t-xs t-muted" x="125" y="240">bilgisayarlı görü</text>

      <rect class="n-warn" x="250" y="145" width="220" height="115" rx="8" />
      <text class="t-b t-on-warn" x="360" y="170">Finans</text>
      <text class="t-sm t-on-warn" x="360" y="196">dolandırıcılık tespiti,</text>
      <text class="t-sm t-on-warn" x="360" y="214">kredi değerlendirmesi</text>
      <text class="t-xs t-on-warn" x="360" y="240">sınıflandırma, anomali tespiti</text>

      <rect class="n-strong" x="485" y="145" width="220" height="115" rx="8" />
      <text class="t-b" x="595" y="170">Öneri ve arama</text>
      <text class="t-sm" x="595" y="196">film, ürün, haber önerisi,</text>
      <text class="t-sm" x="595" y="214">web araması</text>
      <text class="t-xs t-muted" x="595" y="240">benzerlik, sıralama</text>
    </svg>
  </DiagramFrame>
</template>
