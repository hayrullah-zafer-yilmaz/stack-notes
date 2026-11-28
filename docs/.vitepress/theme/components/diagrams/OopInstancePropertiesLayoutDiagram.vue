<template>
  <DiagramFrame caption="İki IkiInt nesnesi. Her nesne kendi başlığını, tür işaretçisini ve kendi A, B alanlarını taşır. Referans nesnenin ortasını, tür işaretçisini gösterir; başlık onun hemen önündedir. Metotların kodu ve statik alanlar türe aittir ve bir kez bulunur; iki nesnenin tür işaretçisi de aynı tür bilgisine gider.">
    <svg viewBox="0 0 720 350" role="img" aria-labelledby="c306a-title c306a-desc">
      <title id="c306a-title">Bir nesnenin bellekteki yerleşimi</title>
      <desc id="c306a-desc">Solda ilk ve ikinci adlı iki değişken. Her biri ortada dört satırlık bir nesneyi gösterir: nesne başlığı, tür işaretçisi, A ve B alanları. İlk nesnede A 3 ve B 4, ikinci nesnede A 7 ve B 1. İki nesnenin tür işaretçisinden çıkan oklar sağdaki tek bir kutuya gider: IkiInt türü, metotların kodu ve statik alanlar, türe ait ve tek kopya. Altta ölçüm notu: iki int alanlı bir nesne 64 bit bir makinede 24 bayt tuttu.</desc>
      <defs>
        <marker id="c306a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="275" y="18">her nesnede ayrı</text>
      <text class="t-xs t-muted" x="585" y="18">türde bir kez</text>

      <rect class="n" x="20" y="62" width="100" height="30" rx="6" />
      <text class="t-sm t-mono" x="70" y="77">ilk</text>
      <path class="l" d="M120 77 H166" marker-end="url(#c306a-ah)" />

      <rect class="n-ghost" x="170" y="30" width="210" height="30" rx="4" />
      <text class="t-xs t-muted" x="275" y="45">nesne başlığı</text>
      <rect class="n-info" x="170" y="62" width="210" height="30" rx="4" />
      <text class="t-xs t-on-info" x="275" y="77">tür işaretçisi</text>
      <rect class="n-accent" x="170" y="94" width="210" height="30" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="275" y="109">A = 3</text>
      <rect class="n-accent" x="170" y="126" width="210" height="30" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="275" y="141">B = 4</text>

      <rect class="n" x="20" y="208" width="100" height="30" rx="6" />
      <text class="t-sm t-mono" x="70" y="223">ikinci</text>
      <path class="l" d="M120 223 H166" marker-end="url(#c306a-ah)" />

      <rect class="n-ghost" x="170" y="176" width="210" height="30" rx="4" />
      <text class="t-xs t-muted" x="275" y="191">nesne başlığı</text>
      <rect class="n-info" x="170" y="208" width="210" height="30" rx="4" />
      <text class="t-xs t-on-info" x="275" y="223">tür işaretçisi</text>
      <rect class="n-accent" x="170" y="240" width="210" height="30" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="275" y="255">A = 7</text>
      <rect class="n-accent" x="170" y="272" width="210" height="30" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="275" y="287">B = 1</text>

      <path class="l-info" d="M380 77 L466 150" marker-end="url(#c306a-ah)" />
      <path class="l-info" d="M380 223 L466 210" marker-end="url(#c306a-ah)" />

      <rect class="n-strong" x="470" y="120" width="230" height="120" rx="6" />
      <text class="t-sm t-b" x="585" y="148">IkiInt türü</text>
      <text class="t-xs" x="585" y="174">metotların kodu</text>
      <text class="t-xs" x="585" y="196">statik alanlar</text>
      <text class="t-xs t-muted" x="585" y="218">türe ait, tek kopya</text>

      <text class="t-xs t-muted" x="360" y="334">ölçüm (64 bit): iki int alanlı nesne 24 bayt; metot ya da statik alan eklemek bu sayıyı değiştirmedi</text>
    </svg>
  </DiagramFrame>
</template>
