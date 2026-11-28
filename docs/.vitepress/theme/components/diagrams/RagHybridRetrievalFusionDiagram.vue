<template>
  <DiagramFrame caption="Tatil sorusunda iki birleştirme. Solda iki getiricinin min-maks ile normalleştirilmiş aday listeleri var; BM25'in tek güçlü eşleşmesi yanlış parça. Alfa 0,2 ile BM25'e ağırlık veren doğrusal birleşim bu yanlış parçayı birinci yapıyor. RRF yalnızca sıralara bakıyor ve iki listede de bulunan doğru parçayı öne alıyor.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="r07f-title r07f-desc">
      <title id="r07f-title">Doğrusal birleşim ile RRF'nin aynı listelerdeki sonucu</title>
      <desc id="r07f-desc">Dört sütun. Birinci sütun yoğun getiricinin normalleştirilmiş puanları: izin 1 ve izin 2 için 1,00, izin 3 ve uzaktan 1 için 0,00. İkinci sütun BM25: seyahat 1 için 1,00, izin 1 için 0,06, izin 2 için 0,00. Üçüncü sütun alfa 0,2 ile doğrusal birleşim: seyahat 1 0,800 ile birinci ve yanlış, izin 1 0,248, izin 2 0,200. Dördüncü sütun RRF: izin 1 0,0325 ile birinci ve doğru, izin 2 0,0320, seyahat 1 0,0164.</desc>
      <defs>
        <marker id="r07f-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="90" y="24">Yoğun (min-maks)</text>
      <rect class="n" x="15" y="40" width="150" height="26" rx="5" />
      <text class="t-xs t-mono" x="90" y="53">izin#1     1,00</text>
      <rect class="n" x="15" y="70" width="150" height="26" rx="5" />
      <text class="t-xs t-mono" x="90" y="83">izin#2     1,00</text>
      <rect class="n" x="15" y="100" width="150" height="26" rx="5" />
      <text class="t-xs t-mono" x="90" y="113">izin#3     0,00</text>
      <rect class="n" x="15" y="130" width="150" height="26" rx="5" />
      <text class="t-xs t-mono" x="90" y="143">uzaktan#1  0,00</text>

      <text class="t-sm t-b" x="265" y="24">BM25 (min-maks)</text>
      <rect class="n-danger" x="190" y="40" width="150" height="26" rx="5" />
      <text class="t-xs t-mono t-on-danger" x="265" y="53">seyahat#1  1,00</text>
      <rect class="n" x="190" y="70" width="150" height="26" rx="5" />
      <text class="t-xs t-mono" x="265" y="83">izin#1     0,06</text>
      <rect class="n" x="190" y="100" width="150" height="26" rx="5" />
      <text class="t-xs t-mono" x="265" y="113">izin#2     0,00</text>

      <path class="l" d="M350 98 H372" marker-end="url(#r07f-ah)" />

      <text class="t-sm t-b" x="455" y="24">Alfa = 0,2</text>
      <rect class="n-danger" x="380" y="40" width="150" height="26" rx="5" />
      <text class="t-xs t-mono t-on-danger" x="455" y="53">✗ seyahat#1 0,800</text>
      <rect class="n" x="380" y="70" width="150" height="26" rx="5" />
      <text class="t-xs t-mono" x="455" y="83">izin#1     0,248</text>
      <rect class="n" x="380" y="100" width="150" height="26" rx="5" />
      <text class="t-xs t-mono" x="455" y="113">izin#2     0,200</text>

      <text class="t-sm t-b" x="630" y="24">RRF (k = 60)</text>
      <rect class="n-tip" x="555" y="40" width="150" height="26" rx="5" />
      <text class="t-xs t-mono t-on-tip" x="630" y="53">✓ izin#1  0,0325</text>
      <rect class="n" x="555" y="70" width="150" height="26" rx="5" />
      <text class="t-xs t-mono" x="630" y="83">izin#2    0,0320</text>
      <rect class="n" x="555" y="100" width="150" height="26" rx="5" />
      <text class="t-xs t-mono" x="630" y="113">seyahat#1 0,0164</text>

      <text class="t-xs t-muted" x="455" y="150">0,2 × 1,00 + 0,8 × 0,06 ≈ 0,248</text>
      <text class="t-xs t-muted" x="630" y="150">1/61 + 1/62 ≈ 0,0325</text>

      <text class="t-xs t-muted" x="360" y="196">Doğru parça izin#1. BM25'in birincisi seyahat#1, yalnızca "gün" sözcüğü yüzünden eşleşti.</text>
      <text class="t-xs t-muted" x="360" y="214">RRF'de iki listede birden bulunmak, tek listede birinci olmaktan değerlidir.</text>
    </svg>
  </DiagramFrame>
</template>
