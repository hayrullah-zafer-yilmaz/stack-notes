<template>
  <DiagramFrame caption="Statik bir metodun doğrudan ulaşabildikleri ve ulaşamadıkları. Parametrelere, statik alan ve özelliklere, diğer statik metotlara ve sabitlere serbestçe ulaşır. Örnek alanları, örnek metotları ve this ise hangi nesneye ait olduklarını bilmeden kullanılamaz; derleyici CS0120 ve CS0026 hatalarını verir. Bir nesne parametre olarak verilirse, o nesnenin örnek üyelerine, aynı sınıftaysa private olanlar dahil, ulaşılabilir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c310a-title c310a-desc">
      <title id="c310a-title">Statik metodun erişebildiği ve erişemediği üyeler</title>
      <desc id="c310a-desc">Ortada Hesap sınıfının statik Ozet metodu var. Solda yeşil kutular: parametreler, statik alanlar ve özellikler, diğer statik metotlar, sabitler; hepsine ok gider. Sağda kırmızı kutular: örnek alanı _bakiye ve CS0120, örnek metodu Rapor() ve CS0120, this ve CS0026; bunlara kesik çizgi gider. Altta mavi bir kutu: parametre olarak verilen nesne üzerinden x._bakiye ve x.Rapor() kullanılabilir.</desc>
      <defs>
        <marker id="c310a-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c310a-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c310a-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-tip" x="116" y="20">doğrudan ulaşır</text>
      <text class="t-xs t-b t-danger" x="604" y="20">doğrudan ulaşamaz</text>

      <rect class="n-tip" x="16" y="36" width="200" height="34" rx="6" />
      <text class="t-xs t-on-tip" x="116" y="53">parametreler</text>
      <rect class="n-tip" x="16" y="82" width="200" height="34" rx="6" />
      <text class="t-xs t-on-tip" x="116" y="99">statik alanlar ve özellikler</text>
      <rect class="n-tip" x="16" y="128" width="200" height="34" rx="6" />
      <text class="t-xs t-on-tip" x="116" y="145">diğer statik metotlar</text>
      <rect class="n-tip" x="16" y="174" width="200" height="34" rx="6" />
      <text class="t-xs t-on-tip" x="116" y="191">sabitler (const)</text>

      <rect class="n-strong" x="270" y="98" width="180" height="64" rx="8" />
      <text class="t-sm t-mono t-b" x="360" y="120">static Ozet()</text>
      <text class="t-xs t-muted" x="360" y="142">Hesap sınıfında</text>

      <path class="l-tip" d="M270 130 H244 V53 H218" marker-end="url(#c310a-aht)" />
      <path class="l-tip" d="M244 99 H218" marker-end="url(#c310a-aht)" />
      <path class="l-tip" d="M244 130 V145 H218" marker-end="url(#c310a-aht)" />
      <path class="l-tip" d="M244 145 V191 H218" marker-end="url(#c310a-aht)" />

      <rect class="n-danger" x="504" y="36" width="200" height="44" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="604" y="52">örnek alanı: _bakiye</text>
      <text class="t-xs t-b t-on-danger" x="604" y="69">CS0120</text>
      <rect class="n-danger" x="504" y="108" width="200" height="44" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="604" y="124">örnek metodu: Rapor()</text>
      <text class="t-xs t-b t-on-danger" x="604" y="141">CS0120</text>
      <rect class="n-danger" x="504" y="180" width="200" height="44" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="604" y="196">this</text>
      <text class="t-xs t-b t-on-danger" x="604" y="213">CS0026</text>

      <path class="l-danger l-dash" d="M450 130 H476 V58 H502" marker-end="url(#c310a-ahd)" />
      <path class="l-danger l-dash" d="M476 130 H502" marker-end="url(#c310a-ahd)" />
      <path class="l-danger l-dash" d="M476 130 V202 H502" marker-end="url(#c310a-ahd)" />

      <path class="l-info" d="M360 162 V234" marker-end="url(#c310a-ahi)" />
      <rect class="n-info" x="190" y="236" width="340" height="52" rx="6" />
      <text class="t-xs t-on-info" x="360" y="254">nesne parametre olarak verilirse: Ozet(Hesap x)</text>
      <text class="t-xs t-mono t-on-info" x="360" y="273">x._bakiye ve x.Rapor() kullanılabilir</text>
    </svg>
  </DiagramFrame>
</template>
