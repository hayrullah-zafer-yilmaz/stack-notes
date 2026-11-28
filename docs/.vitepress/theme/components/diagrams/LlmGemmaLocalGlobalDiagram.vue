<template>
  <DiagramFrame caption="Gemma kuşaklarında yerel (Y) ve global (G) dikkat katmanlarının sırası, ilk 12 katman. Yerel katman yalnızca son W token'a bakar ve küçük bir KV önbelleği tutar; global katman bütün bağlama bakar. Gemma 2 ikisini sırayla dizer. Gemma 3 ve Gemma 4 her beş yerel katmandan sonra bir global katman koyar ve pencereyi 1.024 token'a indirir; bu, uzun bağlamda KV belleğini büyük ölçüde küçültür.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="lmk9-title lmk9-desc">
      <title id="lmk9-title">Gemma 2, Gemma 3 ve Gemma 4 katman düzenleri</title>
      <desc id="lmk9-desc">Üç sıra, her birinde 12 kare. Gemma 2 sırasında Y ve G harfleri sırayla değişir, oran 1:1 ve pencere 4.096 token. Gemma 3 ve Gemma 4 31B sıralarında beş Y karesini bir G karesi izler, oran 5:1 ve pencere 1.024 token.</desc>

      <text class="t-b t-start" x="24" y="40">Gemma 2</text>
      <text class="t-xs t-muted t-start" x="24" y="58">pencere 4.096</text>
      <rect class="n-info" x="150" y="30" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="168" y="48">Y</text>
      <rect class="n-accent" x="190" y="30" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-accent" x="208" y="48">G</text>
      <rect class="n-info" x="230" y="30" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="248" y="48">Y</text>
      <rect class="n-accent" x="270" y="30" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-accent" x="288" y="48">G</text>
      <rect class="n-info" x="310" y="30" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="328" y="48">Y</text>
      <rect class="n-accent" x="350" y="30" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-accent" x="368" y="48">G</text>
      <rect class="n-info" x="390" y="30" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="408" y="48">Y</text>
      <rect class="n-accent" x="430" y="30" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-accent" x="448" y="48">G</text>
      <rect class="n-info" x="470" y="30" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="488" y="48">Y</text>
      <rect class="n-accent" x="510" y="30" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-accent" x="528" y="48">G</text>
      <rect class="n-info" x="550" y="30" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="568" y="48">Y</text>
      <rect class="n-accent" x="590" y="30" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-accent" x="608" y="48">G</text>
      <text class="t-lg t-b t-start" x="644" y="48">1:1</text>

      <text class="t-b t-start" x="24" y="104">Gemma 3</text>
      <text class="t-xs t-muted t-start" x="24" y="122">pencere 1.024</text>
      <rect class="n-info" x="150" y="94" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="168" y="112">Y</text>
      <rect class="n-info" x="190" y="94" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="208" y="112">Y</text>
      <rect class="n-info" x="230" y="94" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="248" y="112">Y</text>
      <rect class="n-info" x="270" y="94" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="288" y="112">Y</text>
      <rect class="n-info" x="310" y="94" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="328" y="112">Y</text>
      <rect class="n-accent" x="350" y="94" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-accent" x="368" y="112">G</text>
      <rect class="n-info" x="390" y="94" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="408" y="112">Y</text>
      <rect class="n-info" x="430" y="94" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="448" y="112">Y</text>
      <rect class="n-info" x="470" y="94" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="488" y="112">Y</text>
      <rect class="n-info" x="510" y="94" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="528" y="112">Y</text>
      <rect class="n-info" x="550" y="94" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="568" y="112">Y</text>
      <rect class="n-accent" x="590" y="94" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-accent" x="608" y="112">G</text>
      <text class="t-lg t-b t-start" x="644" y="112">5:1</text>

      <text class="t-b t-start" x="24" y="168">Gemma 4 31B</text>
      <text class="t-xs t-muted t-start" x="24" y="186">pencere 1.024</text>
      <rect class="n-info" x="150" y="158" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="168" y="176">Y</text>
      <rect class="n-info" x="190" y="158" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="208" y="176">Y</text>
      <rect class="n-info" x="230" y="158" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="248" y="176">Y</text>
      <rect class="n-info" x="270" y="158" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="288" y="176">Y</text>
      <rect class="n-info" x="310" y="158" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="328" y="176">Y</text>
      <rect class="n-accent" x="350" y="158" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-accent" x="368" y="176">G</text>
      <rect class="n-info" x="390" y="158" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="408" y="176">Y</text>
      <rect class="n-info" x="430" y="158" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="448" y="176">Y</text>
      <rect class="n-info" x="470" y="158" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="488" y="176">Y</text>
      <rect class="n-info" x="510" y="158" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="528" y="176">Y</text>
      <rect class="n-info" x="550" y="158" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-info" x="568" y="176">Y</text>
      <rect class="n-accent" x="590" y="158" width="36" height="36" rx="4" />
      <text class="t-sm t-b t-on-accent" x="608" y="176">G</text>
      <text class="t-lg t-b t-start" x="644" y="176">5:1</text>

      <rect class="n-info" x="24" y="222" width="24" height="24" rx="4" />
      <text class="t-sm t-b t-on-info" x="36" y="234">Y</text>
      <text class="t-xs t-start" x="56" y="234">yerel: yalnızca son W token'a bakar</text>
      <rect class="n-accent" x="330" y="222" width="24" height="24" rx="4" />
      <text class="t-sm t-b t-on-accent" x="342" y="234">G</text>
      <text class="t-xs t-start" x="362" y="234">global: bağlamdaki bütün token'lara bakar</text>
    </svg>
  </DiagramFrame>
</template>
