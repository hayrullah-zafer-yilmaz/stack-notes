<template>
  <DiagramFrame caption="Bir cümlenin metin analizinden geçişi; çıktılar sayfadaki oyuncak çözümleyiciden gelir. Her adım bir öncekinin çıktısını alır. Aynı adımlar hem belgelere (indekslerken) hem sorguya (ararken) uygulanmalıdır. Son satırdaki sarı terimler oyuncak kök bulucunun hatalarıdır: 'şubesinden' hiç kısalmamış, 'verildi' ise var olmayan bir 'verild' köküne inmiştir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcf5-title vcf5-desc">
      <title id="vcf5-title">Metin analizi hattı: sözcüklere ayırma, küçük harf, boş sözcükler, kök bulma</title>
      <desc id="vcf5-desc">Beş satır. İlk satır ham metindir. İkinci satırda metin yedi sözcüğe ayrılmıştır. Üçüncü satırda Türkçe kurallarla küçük harfe çevrilmiştir; İSTANBUL istanbul olur. Dördüncü satırda bu boş sözcüğü atılmıştır. Beşinci satırda kökler bulunmuştur: sipariş, sabah, istanbul, şubesinden, kargo, verild. Şubesinden ve verild hatalı olarak işaretlenmiştir.</desc>
      <defs>
        <marker id="vcf5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="16" width="160" height="36" rx="6" />
      <text class="t-sm t-b" x="100" y="34">Ham metin</text>
      <text class="t-sm t-mono t-start" x="196" y="34">Siparişiniz bu sabah İSTANBUL şubesinden KARGOYA verildi.</text>

      <path class="l" d="M100 52 V70" marker-end="url(#vcf5-ah)" />
      <rect class="n-info" x="20" y="74" width="160" height="36" rx="6" />
      <text class="t-sm t-b t-on-info" x="100" y="92">Sözcüklere ayırma</text>
      <text class="t-sm t-mono t-start" x="196" y="92">Siparişiniz | bu | sabah | İSTANBUL | şubesinden | KARGOYA | verildi</text>

      <path class="l" d="M100 110 V128" marker-end="url(#vcf5-ah)" />
      <rect class="n-info" x="20" y="132" width="160" height="36" rx="6" />
      <text class="t-sm t-b t-on-info" x="100" y="150">Türkçe küçük harf</text>
      <text class="t-sm t-mono t-start" x="196" y="150">siparişiniz | bu | sabah | <tspan class="t-accent t-b">istanbul</tspan> | şubesinden | kargoya | verildi</text>

      <path class="l" d="M100 168 V186" marker-end="url(#vcf5-ah)" />
      <rect class="n-info" x="20" y="190" width="160" height="36" rx="6" />
      <text class="t-sm t-b t-on-info" x="100" y="208">Boş sözcükleri at</text>
      <text class="t-sm t-mono t-start" x="196" y="208">siparişiniz | sabah | istanbul | şubesinden | kargoya | verildi</text>

      <path class="l" d="M100 226 V244" marker-end="url(#vcf5-ah)" />
      <rect class="n-tip" x="20" y="248" width="160" height="36" rx="6" />
      <text class="t-sm t-b t-on-tip" x="100" y="266">Kök bul</text>
      <text class="t-sm t-mono t-start" x="196" y="266">sipariş | sabah | istanbul | <tspan class="t-warn t-b">şubesinden</tspan> | kargo | <tspan class="t-warn t-b">verild</tspan></text>
    </svg>
  </DiagramFrame>
</template>
