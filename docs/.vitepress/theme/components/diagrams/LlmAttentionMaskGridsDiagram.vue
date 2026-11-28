<template>
  <DiagramFrame caption="Aynı beş token'lık cümle için iki dikkat maskesi. Her satır bakan token'ı, her sütun bakılan token'ı gösterir; dolu kare görebildiği, boş kare göremediği anlamına gelir. Solda BERT'in çift yönlü maskesi, sağda GPT'nin nedensel maskesi: sağdakinde her token yalnızca kendini ve solundakileri görür, bu yüzden dolu kareler bir üçgen oluşturur.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="lmj2-title lmj2-desc">
      <title id="lmj2-title">Çift yönlü ve nedensel dikkat maskeleri</title>
      <desc id="lmj2-desc">İki adet beşe beş ızgara. Satırlar ve sütunlar Ali, okula, erken, gitti ve nokta token'larıdır. Soldaki ızgarada bütün kareler doludur. Sağdaki ızgarada yalnızca köşegen ve altındaki kareler doludur; köşegenin üstü boştur.</desc>

      <text class="t-b" x="220" y="26">Çift yönlü dikkat (BERT)</text>
      <text class="t-b" x="570" y="26">Nedensel dikkat (GPT)</text>

      <text class="t-xs" x="148" y="68">Ali</text>
      <text class="t-xs" x="184" y="68">okula</text>
      <text class="t-xs" x="220" y="68">erken</text>
      <text class="t-xs" x="256" y="68">gitti</text>
      <text class="t-xs" x="292" y="68">.</text>
      <text class="t-xs t-end" x="122" y="98">Ali</text>
      <text class="t-xs t-end" x="122" y="134">okula</text>
      <text class="t-xs t-end" x="122" y="170">erken</text>
      <text class="t-xs t-end" x="122" y="206">gitti</text>
      <text class="t-xs t-end" x="122" y="242">.</text>
      <rect class="n-accent" x="132" y="82" width="32" height="32" rx="3" />
      <rect class="n-accent" x="168" y="82" width="32" height="32" rx="3" />
      <rect class="n-accent" x="204" y="82" width="32" height="32" rx="3" />
      <rect class="n-accent" x="240" y="82" width="32" height="32" rx="3" />
      <rect class="n-accent" x="276" y="82" width="32" height="32" rx="3" />
      <rect class="n-accent" x="132" y="118" width="32" height="32" rx="3" />
      <rect class="n-accent" x="168" y="118" width="32" height="32" rx="3" />
      <rect class="n-accent" x="204" y="118" width="32" height="32" rx="3" />
      <rect class="n-accent" x="240" y="118" width="32" height="32" rx="3" />
      <rect class="n-accent" x="276" y="118" width="32" height="32" rx="3" />
      <rect class="n-accent" x="132" y="154" width="32" height="32" rx="3" />
      <rect class="n-accent" x="168" y="154" width="32" height="32" rx="3" />
      <rect class="n-accent" x="204" y="154" width="32" height="32" rx="3" />
      <rect class="n-accent" x="240" y="154" width="32" height="32" rx="3" />
      <rect class="n-accent" x="276" y="154" width="32" height="32" rx="3" />
      <rect class="n-accent" x="132" y="190" width="32" height="32" rx="3" />
      <rect class="n-accent" x="168" y="190" width="32" height="32" rx="3" />
      <rect class="n-accent" x="204" y="190" width="32" height="32" rx="3" />
      <rect class="n-accent" x="240" y="190" width="32" height="32" rx="3" />
      <rect class="n-accent" x="276" y="190" width="32" height="32" rx="3" />
      <rect class="n-accent" x="132" y="226" width="32" height="32" rx="3" />
      <rect class="n-accent" x="168" y="226" width="32" height="32" rx="3" />
      <rect class="n-accent" x="204" y="226" width="32" height="32" rx="3" />
      <rect class="n-accent" x="240" y="226" width="32" height="32" rx="3" />
      <rect class="n-accent" x="276" y="226" width="32" height="32" rx="3" />

      <text class="t-xs" x="498" y="68">Ali</text>
      <text class="t-xs" x="534" y="68">okula</text>
      <text class="t-xs" x="570" y="68">erken</text>
      <text class="t-xs" x="606" y="68">gitti</text>
      <text class="t-xs" x="642" y="68">.</text>
      <text class="t-xs t-end" x="472" y="98">Ali</text>
      <text class="t-xs t-end" x="472" y="134">okula</text>
      <text class="t-xs t-end" x="472" y="170">erken</text>
      <text class="t-xs t-end" x="472" y="206">gitti</text>
      <text class="t-xs t-end" x="472" y="242">.</text>
      <rect class="n-accent" x="482" y="82" width="32" height="32" rx="3" />
      <rect class="n-plain" x="518" y="82" width="32" height="32" rx="3" />
      <rect class="n-plain" x="554" y="82" width="32" height="32" rx="3" />
      <rect class="n-plain" x="590" y="82" width="32" height="32" rx="3" />
      <rect class="n-plain" x="626" y="82" width="32" height="32" rx="3" />
      <rect class="n-accent" x="482" y="118" width="32" height="32" rx="3" />
      <rect class="n-accent" x="518" y="118" width="32" height="32" rx="3" />
      <rect class="n-plain" x="554" y="118" width="32" height="32" rx="3" />
      <rect class="n-plain" x="590" y="118" width="32" height="32" rx="3" />
      <rect class="n-plain" x="626" y="118" width="32" height="32" rx="3" />
      <rect class="n-accent" x="482" y="154" width="32" height="32" rx="3" />
      <rect class="n-accent" x="518" y="154" width="32" height="32" rx="3" />
      <rect class="n-accent" x="554" y="154" width="32" height="32" rx="3" />
      <rect class="n-plain" x="590" y="154" width="32" height="32" rx="3" />
      <rect class="n-plain" x="626" y="154" width="32" height="32" rx="3" />
      <rect class="n-accent" x="482" y="190" width="32" height="32" rx="3" />
      <rect class="n-accent" x="518" y="190" width="32" height="32" rx="3" />
      <rect class="n-accent" x="554" y="190" width="32" height="32" rx="3" />
      <rect class="n-accent" x="590" y="190" width="32" height="32" rx="3" />
      <rect class="n-plain" x="626" y="190" width="32" height="32" rx="3" />
      <rect class="n-accent" x="482" y="226" width="32" height="32" rx="3" />
      <rect class="n-accent" x="518" y="226" width="32" height="32" rx="3" />
      <rect class="n-accent" x="554" y="226" width="32" height="32" rx="3" />
      <rect class="n-accent" x="590" y="226" width="32" height="32" rx="3" />
      <rect class="n-accent" x="626" y="226" width="32" height="32" rx="3" />

      <text class="t-sm t-muted" x="220" y="284">her token bütün token'lara bakar</text>
      <text class="t-sm t-muted" x="570" y="284">her token yalnızca kendine ve soluna bakar</text>

      <rect class="n-accent" x="168" y="304" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="190" y="311">bakabilir</text>
      <rect class="n-plain" x="268" y="304" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="290" y="311">göremez</text>
      <text class="t-xs t-muted t-start" x="380" y="311">satır: bakan token · sütun: bakılan token</text>
    </svg>
  </DiagramFrame>
</template>
