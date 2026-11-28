<template>
  <DiagramFrame caption="Bağlam penceresinin paylaşımı, varsayımsal sayılarla. Sistem talimatı, soru ve cevap için ayrılan çıktı payı her istekte sabittir; getirilen parçalara kalan yer, pencereden bunlar çıkarılarak bulunur. Çıktı payını ayırmayı unutan bir hat, uzun bağlamla pencereyi doldurur ve cevabın yarıda kesilmesine yol açar.">
    <svg viewBox="0 0 720 190" role="img" aria-labelledby="r01i-title r01i-desc">
      <title id="r01i-title">Token bütçesi: pencere parçalar arasında nasıl bölünür?</title>
      <desc id="r01i-desc">Yatay bir çubuk 16.000 token'lık bir pencereyi temsil eder. Soldan sağa dört dilim: sistem talimatı 600, getirilen parçalar 14.350, soru 50, çıktı payı 1.000 token. Parçalar dilimi en geniş olanıdır. Çubuğun altında kalan yerin nasıl hesaplandığı yazar.</desc>

      <text class="t-xs t-muted t-start" x="20" y="30">bağlam penceresi: 16.000 token (varsayımsal)</text>

      <rect class="n-info" x="20" y="50" width="40" height="56" />
      <text class="t-xs t-b t-on-info" x="40" y="78">600</text>

      <rect class="n-accent" x="60" y="50" width="574" height="56" />
      <text class="t-sm t-b t-on-accent" x="347" y="70">getirilen parçalar</text>
      <text class="t-xs t-on-accent" x="347" y="90">14.350 token, yaklaşık 41 parça × 350</text>

      <rect class="n" x="634" y="50" width="16" height="56" />

      <rect class="n-tip" x="650" y="50" width="50" height="56" />
      <text class="t-xs t-b t-on-tip" x="675" y="78">1.000</text>

      <path class="l l-thin" d="M40 106 V124" />
      <text class="t-xs t-start" x="20" y="136">sistem talimatı</text>
      <path class="l l-thin" d="M642 106 V150" />
      <text class="t-xs t-end" x="636" y="160">soru: 50</text>
      <path class="l l-thin" d="M675 106 V124" />
      <text class="t-xs t-end" x="700" y="136">çıktı payı</text>

      <text class="t-xs t-muted" x="360" y="180">parçalara kalan = 16.000 − 600 − 50 − 1.000 = 14.350 token</text>
    </svg>
  </DiagramFrame>
</template>
