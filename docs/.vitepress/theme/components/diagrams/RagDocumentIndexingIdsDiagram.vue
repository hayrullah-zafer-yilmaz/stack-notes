<template>
  <DiagramFrame caption="Belgenin başına bir paragraf eklenince iki kimlik şeması farklı davranır. Konum kimliklerinde her sıra numarası artık başka bir metni gösterir: hiçbir kimlik aynı kalmaz, üçünün anlamı değişir. İçerik kimliklerinde eski üç parça kimliklerini korur ve yalnızca yeni paragraf yeni bir kimlik alır. Sayılar sayfadaki kodun çıktısıyla aynıdır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r06h-title r06h-desc">
      <title id="r06h-title">Konum kimliği ile içerik kimliğinin karşılaştırılması</title>
      <desc id="r06h-desc">İki tablo yan yana. Soldaki tabloda konum kimlikleri sıfırdan üçe kadar; eski sürümde ilk üçü 14 gün, devir ve rapor metinlerini gösterir, yeni sürümde aynı kimlikler yeni paragraf, 14 gün ve devir metinlerini, dördüncü kimlik rapor metnini gösterir. İlk üç satır anlamı değişti olarak, dördüncü satır yeni olarak işaretlidir. Sağdaki tabloda içerik kimlikleri: üç eski parça her iki sürümde aynı metni gösterir, yeni paragraf yeni bir kimlik alır. Altta özet: konum için aynı 0, anlamı değişen 3, yeni 1; içerik için aynı 3, anlamı değişen 0, yeni 1.</desc>

      <text class="t-sm t-b" x="183" y="18">Konum kimliği: izin.md#sıra</text>
      <text class="t-sm t-b" x="537" y="18">İçerik kimliği: uuid5(belge, özet, tekrar)</text>

      <text class="t-xs t-muted" x="63" y="42">kimlik</text>
      <text class="t-xs t-muted" x="169" y="42">eski sürüm</text>
      <text class="t-xs t-muted" x="289" y="42">yeni sürüm</text>
      <text class="t-xs t-muted" x="417" y="42">kimlik</text>
      <text class="t-xs t-muted" x="523" y="42">eski sürüm</text>
      <text class="t-xs t-muted" x="643" y="42">yeni sürüm</text>

      <rect class="n" x="20" y="54" width="86" height="26" rx="4" />
      <text class="t-xs t-mono" x="63" y="67">#0</text>
      <rect class="n-plain" x="112" y="54" width="114" height="26" rx="4" />
      <text class="t-xs" x="169" y="67">izin 14 gün</text>
      <rect class="n-danger" x="232" y="54" width="114" height="26" rx="4" />
      <text class="t-xs t-on-danger" x="289" y="67">yeni paragraf</text>

      <rect class="n" x="20" y="86" width="86" height="26" rx="4" />
      <text class="t-xs t-mono" x="63" y="99">#1</text>
      <rect class="n-plain" x="112" y="86" width="114" height="26" rx="4" />
      <text class="t-xs" x="169" y="99">devredilebilir</text>
      <rect class="n-danger" x="232" y="86" width="114" height="26" rx="4" />
      <text class="t-xs t-on-danger" x="289" y="99">izin 14 gün</text>

      <rect class="n" x="20" y="118" width="86" height="26" rx="4" />
      <text class="t-xs t-mono" x="63" y="131">#2</text>
      <rect class="n-plain" x="112" y="118" width="114" height="26" rx="4" />
      <text class="t-xs" x="169" y="131">rapor zorunlu</text>
      <rect class="n-danger" x="232" y="118" width="114" height="26" rx="4" />
      <text class="t-xs t-on-danger" x="289" y="131">devredilebilir</text>

      <rect class="n" x="20" y="150" width="86" height="26" rx="4" />
      <text class="t-xs t-mono" x="63" y="163">#3</text>
      <rect class="n-ghost" x="112" y="150" width="114" height="26" rx="4" />
      <text class="t-xs t-muted" x="169" y="163">yok</text>
      <rect class="n-info" x="232" y="150" width="114" height="26" rx="4" />
      <text class="t-xs t-on-info" x="289" y="163">rapor zorunlu</text>

      <path class="l l-thin l-dash" d="M360 30 V184" />

      <rect class="n" x="374" y="54" width="86" height="26" rx="4" />
      <text class="t-xs t-mono" x="417" y="67">7e7e69a3…</text>
      <rect class="n-plain" x="466" y="54" width="114" height="26" rx="4" />
      <text class="t-xs" x="523" y="67">izin 14 gün</text>
      <rect class="n-tip" x="586" y="54" width="114" height="26" rx="4" />
      <text class="t-xs t-on-tip" x="643" y="67">izin 14 gün</text>

      <rect class="n" x="374" y="86" width="86" height="26" rx="4" />
      <text class="t-xs t-mono" x="417" y="99">cb36f4f2…</text>
      <rect class="n-plain" x="466" y="86" width="114" height="26" rx="4" />
      <text class="t-xs" x="523" y="99">devredilebilir</text>
      <rect class="n-tip" x="586" y="86" width="114" height="26" rx="4" />
      <text class="t-xs t-on-tip" x="643" y="99">devredilebilir</text>

      <rect class="n" x="374" y="118" width="86" height="26" rx="4" />
      <text class="t-xs t-mono" x="417" y="131">5d99bc54…</text>
      <rect class="n-plain" x="466" y="118" width="114" height="26" rx="4" />
      <text class="t-xs" x="523" y="131">rapor zorunlu</text>
      <rect class="n-tip" x="586" y="118" width="114" height="26" rx="4" />
      <text class="t-xs t-on-tip" x="643" y="131">rapor zorunlu</text>

      <rect class="n" x="374" y="150" width="86" height="26" rx="4" />
      <text class="t-xs t-mono" x="417" y="163">743d7e12…</text>
      <rect class="n-ghost" x="466" y="150" width="114" height="26" rx="4" />
      <text class="t-xs t-muted" x="523" y="163">yok</text>
      <rect class="n-info" x="586" y="150" width="114" height="26" rx="4" />
      <text class="t-xs t-on-info" x="643" y="163">yeni paragraf</text>

      <text class="t-xs t-b t-danger" x="183" y="202">aynı 0 · anlamı değişen 3 · yeni 1</text>
      <text class="t-xs t-b t-tip" x="537" y="202">aynı 3 · anlamı değişen 0 · yeni 1</text>

      <rect class="n-tip" x="150" y="226" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="170" y="232">aynı metin</text>
      <rect class="n-danger" x="270" y="226" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="290" y="232">kimlik başka metni gösteriyor</text>
      <rect class="n-info" x="480" y="226" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="500" y="232">yeni kayıt</text>
    </svg>
  </DiagramFrame>
</template>
