<template>
  <DiagramFrame caption="Sorguyu anlamanın çıktısı yapılandırılmış alanlardır. Amaç, getirmenin gerekip gerekmediğini söyler; varlıklar arama metnine ve anahtar sözcük eşleşmesine gider; kısıtlar üst veri filtresine dönüşür; soru türü cevabın biçimini ve izlenecek yolu belirler. Tarih aralığı, bugünün tarihi 4 Aralık 2026 kabul edilerek hesaplandı.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="r02g-title r02g-desc">
      <title id="r02g-title">Sorgudan yapılandırılmış alanlara</title>
      <desc id="r02g-desc">Solda bir soru kutusu: geçen ay yayımlanan masraf politikasında taksi ücreti ne kadar. Ortada dört alan kutusu: amaç bilgi, varlıklar masraf politikası ve taksi, tarih kısıtı 1-30 Kasım 2026, soru türü sayısal. Sağda her alanın kullanıldığı yer: getirmenin gerekip gerekmediği, arama metni, üst veri filtresi ve cevap biçimi. Altta alanların kodla doğrulandığı yazar.</desc>
      <defs>
        <marker id="r02g-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="90" width="170" height="90" rx="8" />
      <text class="t-sm t-b" x="95" y="110">Soru</text>
      <text class="t-xs" x="95" y="132">Geçen ay yayımlanan</text>
      <text class="t-xs" x="95" y="148">masraf politikasında</text>
      <text class="t-xs" x="95" y="164">taksi ücreti ne kadar?</text>

      <path class="l l-thin" d="M180 120 L226 43" marker-end="url(#r02g-ah)" />
      <path class="l l-thin" d="M180 130 L226 99" marker-end="url(#r02g-ah)" />
      <path class="l l-thin" d="M180 145 L226 155" marker-end="url(#r02g-ah)" />
      <path class="l l-thin" d="M180 160 L226 211" marker-end="url(#r02g-ah)" />

      <rect class="n-info" x="230" y="20" width="210" height="46" rx="6" />
      <text class="t-sm t-b t-on-info" x="335" y="36">amaç: bilgi</text>
      <text class="t-xs t-on-info" x="335" y="54">işlem ya da sohbet değil</text>

      <rect class="n-info" x="230" y="76" width="210" height="46" rx="6" />
      <text class="t-sm t-b t-on-info" x="335" y="92">varlıklar</text>
      <text class="t-xs t-on-info" x="335" y="110">masraf politikası, taksi</text>

      <rect class="n-info" x="230" y="132" width="210" height="46" rx="6" />
      <text class="t-sm t-b t-on-info" x="335" y="148">kısıt: yayın tarihi</text>
      <text class="t-xs t-on-info" x="335" y="166">2026-11-01 ile 2026-11-30</text>

      <rect class="n-info" x="230" y="188" width="210" height="46" rx="6" />
      <text class="t-sm t-b t-on-info" x="335" y="204">tür: sayısal</text>
      <text class="t-xs t-on-info" x="335" y="222">kısa, sayı içeren cevap</text>

      <path class="l" d="M440 43 H496" marker-end="url(#r02g-ah)" />
      <path class="l" d="M440 99 H496" marker-end="url(#r02g-ah)" />
      <path class="l" d="M440 155 H496" marker-end="url(#r02g-ah)" />
      <path class="l" d="M440 211 H496" marker-end="url(#r02g-ah)" />

      <rect class="n-tip" x="500" y="20" width="210" height="46" rx="6" />
      <text class="t-sm t-b t-on-tip" x="605" y="36">Getirme gerekli mi?</text>
      <text class="t-xs t-on-tip" x="605" y="54">sohbet ve işlemde atlanır</text>

      <rect class="n-tip" x="500" y="76" width="210" height="46" rx="6" />
      <text class="t-sm t-b t-on-tip" x="605" y="92">Arama metni</text>
      <text class="t-xs t-on-tip" x="605" y="110">vektör ve anahtar sözcük</text>

      <rect class="n-tip" x="500" y="132" width="210" height="46" rx="6" />
      <text class="t-sm t-b t-on-tip" x="605" y="148">Üst veri filtresi</text>
      <text class="t-xs t-on-tip" x="605" y="166">yalnızca Kasım 2026 belgeleri</text>

      <rect class="n-tip" x="500" y="188" width="210" height="46" rx="6" />
      <text class="t-sm t-b t-on-tip" x="605" y="204">Cevap biçimi</text>
      <text class="t-xs t-on-tip" x="605" y="222">tek tutar ve kaynağı</text>

      <text class="t-xs t-muted" x="360" y="262">Alanlar kodla doğrulanır; geçersiz alan atılır ve arama filtresiz sürer.</text>
    </svg>
  </DiagramFrame>
</template>
