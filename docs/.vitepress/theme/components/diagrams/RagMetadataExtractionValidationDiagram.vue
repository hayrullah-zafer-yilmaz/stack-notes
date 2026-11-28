<template>
  <DiagramFrame caption="Bir LLM'in çıkardığı üst verinin kabul edilmeden önce geçtiği denetimler. Her denetim ucuz bir kod parçasıdır. Bir alan herhangi bir denetimden geçemezse boş bırakılır, hata ve modelin ham çıktısı kaydedilir; uydurma bir değer indekse yazılmaz. Yetki ve gizlilik alanları bu yoldan hiç geçmez.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="r04h-title r04h-desc">
      <title id="r04h-title">LLM çıktısını doğrulama adımları</title>
      <desc id="r04h-desc">Soldan sağa beş kutu: LLM çıktısı, JSON mu, şema (zorunlu alanlar, izinli değerler), değerler (tarih ayrışıyor mu), kanıt (metinde geçiyor mu). Ortadaki üç denetimden ve sonuncudan hayır okları alttaki uzun kutuya iner: alan boş bırakılır, hata ve ham çıktı kaydedilir. Son denetimden evet oku kabul kutusuna iner. En altta kırmızı bir not: yetki ve gizlilik alanları bu yoldan geçmez, yalnız kaynak sistemden gelir.</desc>
      <defs>
        <marker id="r04h-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="10" y="60" width="124" height="56" rx="8" />
      <text class="t-sm t-b t-on-accent" x="72" y="80">LLM çıktısı</text>
      <text class="t-xs t-on-accent" x="72" y="100">ham metin</text>
      <path class="l" d="M134 88 H150" marker-end="url(#r04h-ah)" />

      <rect class="n-info" x="154" y="60" width="124" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="216" y="80">JSON mu?</text>
      <text class="t-xs t-on-info" x="216" y="100">json.loads</text>
      <path class="l" d="M278 88 H294" marker-end="url(#r04h-ah)" />

      <rect class="n-info" x="298" y="60" width="124" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="360" y="80">Şema</text>
      <text class="t-xs t-on-info" x="360" y="100">alan, izinli değer</text>
      <path class="l" d="M422 88 H438" marker-end="url(#r04h-ah)" />

      <rect class="n-info" x="442" y="60" width="124" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="504" y="80">Değerler</text>
      <text class="t-xs t-on-info" x="504" y="100">tarih ayrışıyor mu</text>
      <path class="l" d="M566 88 H582" marker-end="url(#r04h-ah)" />

      <rect class="n-info" x="586" y="60" width="124" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="648" y="80">Kanıt</text>
      <text class="t-xs t-on-info" x="648" y="100">metinde geçiyor mu</text>

      <path class="l l-warn" d="M216 116 V162" marker-end="url(#r04h-ah)" />
      <path class="l l-warn" d="M360 116 V162" marker-end="url(#r04h-ah)" />
      <path class="l l-warn" d="M504 116 V162" marker-end="url(#r04h-ah)" />
      <path class="l l-warn" d="M606 116 L570 186" marker-end="url(#r04h-ah)" />
      <text class="t-xs t-warn t-start" x="222" y="140">hayır</text>
      <text class="t-xs t-warn t-start" x="366" y="140">hayır</text>
      <text class="t-xs t-warn t-start" x="510" y="140">hayır</text>
      <path class="l l-tip" d="M676 116 V162" marker-end="url(#r04h-ah)" />
      <text class="t-xs t-tip t-start" x="682" y="140">evet</text>

      <rect class="n-warn" x="154" y="166" width="412" height="56" rx="8" />
      <text class="t-sm t-b t-on-warn" x="360" y="186">Alan boş bırakılır</text>
      <text class="t-xs t-on-warn" x="360" y="206">hata ve ham çıktı kaydedilir, gerekirse yeniden denenir</text>

      <rect class="n-tip" x="586" y="166" width="124" height="56" rx="8" />
      <text class="t-sm t-b t-on-tip" x="648" y="186">Kabul</text>
      <text class="t-xs t-on-tip" x="648" y="206">kaynak: llm</text>

      <text class="t-xs t-b t-danger t-start" x="10" y="252">Yetki ve gizlilik alanları bu yoldan geçmez: yalnızca kaynak sistemden gelir.</text>
    </svg>
  </DiagramFrame>
</template>
