<template>
  <DiagramFrame caption="Sayfadaki oyuncak örneğin özeti. Oyuncak çift kodlayıcı her metni önceden bir kök kümesine indirir; iki belgenin kümesi aynı olduğu için ikisine de 0,75 verir. Oyuncak çapraz kodlayıcı ise sorguyu ve belgeyi birlikte okur ve 'İstanbul nereden, Ankara nereye' rollerini karşılaştırır: yönü ters olan belgeye 0, doğru olana 1 verir. Gerçek modeller kural değil, öğrenilmiş dikkat kullanır; fark yine de aynı yerden doğar.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="vcf16-title vcf16-desc">
      <title id="vcf16-title">Yönü ters iki belge: çift ve çapraz kodlayıcının puanları</title>
      <desc id="vcf16-desc">Üstte sorgu: İstanbul'dan Ankara'ya otobüs. Altında iki belge satırı var. Birinci belge Ankara'dan İstanbul'a otobüs seferleri; çift kodlayıcı 0,75, çapraz kodlayıcı 0,00 verir ve iki şehir eşleşmesi yön uyuşmazlığı olarak sarı işaretlidir. İkinci belge İstanbul'dan Ankara'ya otobüs seferleri; çift kodlayıcı yine 0,75, çapraz kodlayıcı 1,00 verir.</desc>

      <rect class="n-accent" x="170" y="14" width="380" height="36" rx="6" />
      <text class="t-sm t-b t-on-accent" x="360" y="32">Sorgu: İstanbul'dan Ankara'ya otobüs</text>

      <text class="t-xs t-b t-muted" x="590" y="70">çift</text>
      <text class="t-xs t-b t-muted" x="660" y="70">çapraz</text>

      <rect class="n-warn" x="20" y="84" width="530" height="80" rx="6" />
      <text class="t-sm t-b t-start t-on-warn" x="34" y="104">Belge A: Ankara'dan İstanbul'a otobüs seferleri</text>
      <text class="t-xs t-start t-on-warn" x="34" y="128">İstanbul: sorguda nereden, belgede nereye ✗</text>
      <text class="t-xs t-start t-on-warn" x="34" y="146">Ankara: sorguda nereye, belgede nereden ✗</text>
      <text class="t-xs t-start t-on-warn" x="330" y="137">otobüs: eşleşti ✓</text>
      <rect class="n" x="560" y="104" width="60" height="40" rx="4" />
      <text class="t-sm t-mono" x="590" y="124">0,75</text>
      <rect class="n-danger" x="630" y="104" width="60" height="40" rx="4" />
      <text class="t-sm t-mono t-b t-on-danger" x="660" y="124">0,00</text>

      <rect class="n-tip" x="20" y="180" width="530" height="80" rx="6" />
      <text class="t-sm t-b t-start t-on-tip" x="34" y="200">Belge B: İstanbul'dan Ankara'ya otobüs seferleri</text>
      <text class="t-xs t-start t-on-tip" x="34" y="224">İstanbul: iki tarafta da nereden ✓</text>
      <text class="t-xs t-start t-on-tip" x="34" y="242">Ankara: iki tarafta da nereye ✓</text>
      <text class="t-xs t-start t-on-tip" x="330" y="233">otobüs: eşleşti ✓</text>
      <rect class="n" x="560" y="200" width="60" height="40" rx="4" />
      <text class="t-sm t-mono" x="590" y="220">0,75</text>
      <rect class="n-tip" x="630" y="200" width="60" height="40" rx="4" />
      <text class="t-sm t-mono t-b t-on-tip" x="660" y="220">1,00</text>
    </svg>
  </DiagramFrame>
</template>
