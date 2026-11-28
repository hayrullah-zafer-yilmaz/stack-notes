<template>
  <DiagramFrame caption="Bir JSDoc yorumunun parçaları. Yorum tam olarak /** ile açılır, bir özet açıklama ve @ ile başlayan etiketler içerir, */ ile kapanır ve hemen altındaki bildirime bağlanır. Etiketlerdeki süslü parantezler tip ifadesidir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c7-title c7-desc">
      <title id="c7-title">JSDoc yorumunun anatomisi</title>
      <desc id="c7-desc">Solda topla fonksiyonunun üstündeki JSDoc yorumu satır satır gösterilir. Sağdaki açıklamalar satırlara çizgilerle bağlanır: /** ile açılır ve /*** sayılmaz; özet açıklama; @param etiketi tip, ad ve açıklama alır; @returns dönüş tipini ve açıklamasını verir; */ ile kapanır; yorum hemen altındaki fonksiyon bildirimine bağlanır. Altta, motor için bunun sıradan bir yorum olduğu notu yer alır.</desc>

      <rect class="n" x="20" y="30" width="330" height="232" rx="6" />
      <text class="t-sm t-mono t-start" x="36" y="50">/**</text>
      <text class="t-sm t-mono t-start" x="43" y="72">* İki sayının toplamını döndürür.</text>
      <text class="t-sm t-mono t-start" x="43" y="94">*</text>
      <text class="t-sm t-mono t-start" x="43" y="116">* <tspan class="t-accent">@param</tspan> <tspan class="t-info">{number}</tspan> a - İlk sayı</text>
      <text class="t-sm t-mono t-start" x="43" y="138">* <tspan class="t-accent">@param</tspan> <tspan class="t-info">{number}</tspan> b - İkinci sayı</text>
      <text class="t-sm t-mono t-start" x="43" y="160">* <tspan class="t-accent">@returns</tspan> <tspan class="t-info">{number}</tspan> Toplam</text>
      <text class="t-sm t-mono t-start" x="43" y="182">*/</text>
      <text class="t-sm t-mono t-start" x="36" y="204">function topla(a, b) {</text>
      <text class="t-sm t-mono t-start" x="50" y="226">return a + b</text>
      <text class="t-sm t-mono t-start" x="36" y="248">}</text>

      <path class="l l-thin" d="M66 50 H416" />
      <path class="l l-thin" d="M300 72 L416 86" />
      <path class="l l-thin" d="M300 116 L416 122" />
      <path class="l l-thin" d="M250 160 L416 158" />
      <path class="l l-thin" d="M66 182 L416 194" />
      <path class="l l-thin" d="M210 204 L416 230" />

      <rect class="n-plain" x="420" y="36" width="280" height="28" rx="4" />
      <text class="t-sm" x="560" y="50">/** ile açılır (/*** sayılmaz)</text>
      <rect class="n-plain" x="420" y="72" width="280" height="28" rx="4" />
      <text class="t-sm" x="560" y="86">Özet açıklama (ilk cümle)</text>
      <rect class="n-accent" x="420" y="108" width="280" height="28" rx="4" />
      <text class="t-sm t-on-accent" x="560" y="122">@param {tip} ad - açıklama</text>
      <rect class="n-accent" x="420" y="144" width="280" height="28" rx="4" />
      <text class="t-sm t-on-accent" x="560" y="158">@returns {tip} dönüş değeri</text>
      <rect class="n-plain" x="420" y="180" width="280" height="28" rx="4" />
      <text class="t-sm" x="560" y="194">*/ ile kapanır</text>
      <rect class="n-info" x="420" y="216" width="280" height="28" rx="4" />
      <text class="t-sm t-on-info" x="560" y="230">Hemen altındaki bildirime bağlanır</text>

      <text class="t-xs t-muted" x="360" y="284">Motor için bu da sıradan bir /* */ yorumudur; anlamı JSDoc, TypeScript ve editörler için vardır.</text>
    </svg>
  </DiagramFrame>
</template>
