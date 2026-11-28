<template>
  <DiagramFrame caption="Sayfadaki örnekte cevabın beş cümlesi ve atıf yaptıkları üç pasaj. Yeşil çizgiler cümleyi destekleyen atıflardır. İkinci cümle ancak [1] ve [2] birlikte okunduğunda desteklenir; bu yüzden iki atıf da gereklidir. Üçüncü cümlede [2] gereksizdir, çünkü [3] tek başına yeter. Dördüncü cümlenin atfı onu desteklemiyor. Beşinci cümle [2] ile desteklenebilirdi, ama atıfı yok.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="r13n-title r13n-desc">
      <title id="r13n-title">Atıflar: destekleyen, gereksiz, desteklemeyen ve eksik</title>
      <desc id="r13n-desc">Solda beş cümle, sağda üç pasaj. Birinci cümleden birinci pasaja destekleyen bir çizgi. İkinci cümleden birinci ve ikinci pasaja destekleyen iki çizgi. Üçüncü cümleden üçüncü pasaja destekleyen, ikinci pasaja gereksiz bir çizgi. Dördüncü cümleden birinci pasaja desteklemeyen bir çizgi. Beşinci cümleden ikinci pasaja giden kesik çizgi eksik atfı gösteriyor.</desc>

      <text class="t-xs t-b t-muted" x="170" y="18">cevabın cümleleri</text>
      <text class="t-xs t-b t-muted" x="590" y="18">bağlamdaki pasajlar</text>

      <rect class="n" x="20" y="30" width="300" height="40" rx="6" />
      <text class="t-xs t-start" x="30" y="50">1. 14 gün içinde iade edebilirsiniz.</text>
      <rect class="n" x="20" y="84" width="300" height="40" rx="6" />
      <text class="t-xs t-start" x="30" y="104">2. İade ücretsiz, kod sipariş sayfasında.</text>
      <rect class="n" x="20" y="138" width="300" height="40" rx="6" />
      <text class="t-xs t-start" x="30" y="158">3. 1-2 iş gününde kargoya verilir.</text>
      <rect class="n" x="20" y="192" width="300" height="40" rx="6" />
      <text class="t-xs t-start" x="30" y="212">4. Para 3 iş gününde hesabınıza geçer.</text>
      <rect class="n" x="20" y="246" width="300" height="40" rx="6" />
      <text class="t-xs t-start" x="30" y="266">5. Kargo kodu sipariş sayfasında.</text>

      <rect class="n-info" x="480" y="50" width="220" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="590" y="68">[1] iade koşulları</text>
      <text class="t-xs t-on-info" x="590" y="86">14 gün, ücretsiz</text>
      <rect class="n-info" x="480" y="140" width="220" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="590" y="158">[2] iade kargo kodu</text>
      <text class="t-xs t-on-info" x="590" y="176">sipariş sayfasında</text>
      <rect class="n-info" x="480" y="230" width="220" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="590" y="248">[3] kargo süresi</text>
      <text class="t-xs t-on-info" x="590" y="266">1-2 iş günü</text>

      <path class="l-tip" d="M320 50 L480 70" />
      <path class="l-tip" d="M320 100 L480 80" />
      <path class="l-tip" d="M320 108 L480 160" />
      <path class="l-tip" d="M320 160 L480 250" />
      <path class="l-warn" d="M320 154 L480 168" />
      <path class="l-danger" d="M320 210 L480 92" />
      <path class="l l-dash" d="M320 266 L480 180" />

      <text class="t-xs t-b t-tip t-start" x="20" y="306">yeşil: destekliyor</text>
      <text class="t-xs t-b t-warn t-start" x="170" y="306">turuncu: gereksiz</text>
      <text class="t-xs t-b t-danger t-start" x="320" y="306">kırmızı: desteklemiyor</text>
      <text class="t-xs t-b t-muted t-start" x="500" y="306">kesik: eksik atıf</text>
    </svg>
  </DiagramFrame>
</template>
