<template>
  <DiagramFrame caption="Bir görüntü üretim prompt'unun parçaları. Konuyla başlayın, sonra ortamı, stili, kompozisyonu ve ışığı ekleyin. Görselin üstünde yazı istiyorsanız onu kısa tutun ve tırnak içinde verin. İstemediğiniz şeyleri yalnızca negatif prompt'u destekleyen araçlarda, ayrı bir alanda yazın.">
    <svg viewBox="0 0 720 336" role="img" aria-labelledby="pef4-title pef4-desc">
      <title id="pef4-title">Görüntü üretim prompt'unun parçaları</title>
      <desc id="pef4-desc">Yedi satır: konu, ortam, stil, kompozisyon, ışık, yazı ve negatif prompt. Her satırda solda parçanın adı, sağda bir cheesecake fotoğrafı için örnek metin yer alır. Son satır kesik çizgiyle ayrılmıştır ve yalnızca destekleyen araçlarda kullanılan negatif prompt'u gösterir.</desc>

      <rect class="n-accent" x="20" y="20" width="140" height="36" rx="6" />
      <text class="t-sm t-b t-on-accent" x="90" y="38">Konu</text>
      <rect class="n-plain" x="172" y="20" width="528" height="36" rx="6" />
      <text class="t-sm t-start" x="186" y="38">Tek dilim limonlu cheesecake, bir kafenin vitrininde</text>

      <rect class="n-info" x="20" y="64" width="140" height="36" rx="6" />
      <text class="t-sm t-b t-on-info" x="90" y="82">Ortam</text>
      <rect class="n-plain" x="172" y="64" width="528" height="36" rx="6" />
      <text class="t-sm t-start" x="186" y="82">Arkada bulanık, yağmurlu bir İstanbul sokağı</text>

      <rect class="n-info" x="20" y="108" width="140" height="36" rx="6" />
      <text class="t-sm t-b t-on-info" x="90" y="126">Stil</text>
      <rect class="n-plain" x="172" y="108" width="528" height="36" rx="6" />
      <text class="t-sm t-start" x="186" y="126">Yemek fotoğrafçılığı, 50 mm objektif, sığ alan derinliği</text>

      <rect class="n-info" x="20" y="152" width="140" height="36" rx="6" />
      <text class="t-sm t-b t-on-info" x="90" y="170">Kompozisyon</text>
      <rect class="n-plain" x="172" y="152" width="528" height="36" rx="6" />
      <text class="t-sm t-start" x="186" y="170">Yakın çekim, tabak görüntünün sol üçte birinde</text>

      <rect class="n-info" x="20" y="196" width="140" height="36" rx="6" />
      <text class="t-sm t-b t-on-info" x="90" y="214">Işık</text>
      <rect class="n-plain" x="172" y="196" width="528" height="36" rx="6" />
      <text class="t-sm t-start" x="186" y="214">Pencereden gelen yumuşak, sıcak öğleden sonra ışığı</text>

      <rect class="n-warn" x="20" y="240" width="140" height="36" rx="6" />
      <text class="t-sm t-b t-on-warn" x="90" y="258">Yazı</text>
      <rect class="n-plain" x="172" y="240" width="528" height="36" rx="6" />
      <text class="t-sm t-start" x="186" y="258">"Bugünün tatlısı" (kısa, tırnak içinde, birebir)</text>

      <path class="l l-thin l-dash" d="M20 286 H700" />

      <rect class="n-ghost" x="20" y="294" width="140" height="36" rx="6" />
      <text class="t-sm t-b" x="90" y="312">Negatif prompt</text>
      <rect class="n-ghost" x="172" y="294" width="528" height="36" rx="6" />
      <text class="t-sm t-start" x="186" y="312">insan, logo (yalnızca destekleyen araçlarda, ayrı bir alanda)</text>
    </svg>
  </DiagramFrame>
</template>
