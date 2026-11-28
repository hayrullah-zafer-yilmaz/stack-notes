<template>
  <DiagramFrame caption="Yönlendiricinin 12 etiketli mesajdaki karışıklık tablosu. Satırlar doğru etiketi, sütunlar yönlendiricinin seçtiği etiketi gösterir. Köşegendeki kutular doğru yönlendirmelerdir; köşegenin dışındaki her sayı, bir isteğin yanlış prompt'a gittiği anlamına gelir. Burada iki hata kural sırasından, bir hata küçük modelden geliyor.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="pef11-title pef11-desc">
      <title id="pef11-title">Yönlendirme doğruluğunu ölçen karışıklık tablosu</title>
      <desc id="pef11-desc">Dört satır ve dört sütundan oluşan bir tablo: iade, teknik, kargo ve genel. Köşegende 2, 3, 2 ve 2 doğru yönlendirme vardır. Köşegen dışında üç hata vardır: bir iade mesajı kargoya, bir iade mesajı genele, bir teknik mesaj kargoya gitmiştir. Sağdaki notlar doğruluğun 12'de 9 olduğunu ve hataların kaynağını yazar.</desc>

      <text class="t-sm t-b" x="340" y="24">yönlendiricinin seçtiği etiket</text>
      <text class="t-xs t-muted t-end" x="188" y="56">doğru etiket</text>
      <text class="t-xs t-muted" x="235" y="56">iade</text>
      <text class="t-xs t-muted" x="305" y="56">teknik</text>
      <text class="t-xs t-muted" x="375" y="56">kargo</text>
      <text class="t-xs t-muted" x="445" y="56">genel</text>
      <text class="t-sm t-end" x="188" y="92">iade</text>
      <rect class="n-tip" x="200" y="70" width="70" height="44" />
      <text class="t-sm t-b t-on-tip" x="235" y="92">2</text>
      <rect class="n-plain" x="270" y="70" width="70" height="44" />
      <text class="t-sm t-b t-muted" x="305" y="92">0</text>
      <rect class="n-warn" x="340" y="70" width="70" height="44" />
      <text class="t-sm t-b t-on-warn" x="375" y="92">1</text>
      <rect class="n-warn" x="410" y="70" width="70" height="44" />
      <text class="t-sm t-b t-on-warn" x="445" y="92">1</text>
      <text class="t-sm t-end" x="188" y="136">teknik</text>
      <rect class="n-plain" x="200" y="114" width="70" height="44" />
      <text class="t-sm t-b t-muted" x="235" y="136">0</text>
      <rect class="n-tip" x="270" y="114" width="70" height="44" />
      <text class="t-sm t-b t-on-tip" x="305" y="136">3</text>
      <rect class="n-warn" x="340" y="114" width="70" height="44" />
      <text class="t-sm t-b t-on-warn" x="375" y="136">1</text>
      <rect class="n-plain" x="410" y="114" width="70" height="44" />
      <text class="t-sm t-b t-muted" x="445" y="136">0</text>
      <text class="t-sm t-end" x="188" y="180">kargo</text>
      <rect class="n-plain" x="200" y="158" width="70" height="44" />
      <text class="t-sm t-b t-muted" x="235" y="180">0</text>
      <rect class="n-plain" x="270" y="158" width="70" height="44" />
      <text class="t-sm t-b t-muted" x="305" y="180">0</text>
      <rect class="n-tip" x="340" y="158" width="70" height="44" />
      <text class="t-sm t-b t-on-tip" x="375" y="180">2</text>
      <rect class="n-plain" x="410" y="158" width="70" height="44" />
      <text class="t-sm t-b t-muted" x="445" y="180">0</text>
      <text class="t-sm t-end" x="188" y="224">genel</text>
      <rect class="n-plain" x="200" y="202" width="70" height="44" />
      <text class="t-sm t-b t-muted" x="235" y="224">0</text>
      <rect class="n-plain" x="270" y="202" width="70" height="44" />
      <text class="t-sm t-b t-muted" x="305" y="224">0</text>
      <rect class="n-plain" x="340" y="202" width="70" height="44" />
      <text class="t-sm t-b t-muted" x="375" y="224">0</text>
      <rect class="n-tip" x="410" y="202" width="70" height="44" />
      <text class="t-sm t-b t-on-tip" x="445" y="224">2</text>

      <text class="t-lg t-start" x="510" y="92">Doğruluk: 9 / 12</text>
      <text class="t-xs t-muted t-start" x="510" y="124">köşegen: doğru yönlendirme</text>
      <text class="t-xs t-warn t-start" x="510" y="156">kural sırası: 2 hata</text>
      <text class="t-xs t-muted t-start" x="510" y="174">kargo kuralı önce çalıştı</text>
      <text class="t-xs t-warn t-start" x="510" y="206">küçük model: 1 hata</text>
      <text class="t-xs t-muted t-start" x="510" y="224">iade isteğini genel sandı</text>
    </svg>
  </DiagramFrame>
</template>
