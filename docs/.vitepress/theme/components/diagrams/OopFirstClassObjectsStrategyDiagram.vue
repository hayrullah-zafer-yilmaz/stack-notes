<template>
  <DiagramFrame caption="Aynı indirim davranışı Sepet.Ode'ye iki biçimde verilebilir. Üstte bir Func&lt;decimal, decimal&gt; temsilcisi: tek bir işlem, adı yok, çağrının yanında yazılır. Altta IIndirim arayüzü: bir açıklama ve bir hesap metodu taşır; YuzdeIndirim ve EsikIndirimi bu arayüzü uygulayan, adı ve verisi olan sınıflardır. İkisi de birinci sınıf değerdir: saklanır, argüman olarak verilir, döndürülür.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="c416b-title c416b-desc">
      <title id="c416b-title">Strateji olarak fonksiyon ve strateji olarak nesne</title>
      <desc id="c416b-desc">Soldaki Sepet kutusunun Ode metodundan iki ok çıkar. Üstteki ok Func&lt;decimal, decimal&gt; kutusuna, oradan da tutar =&gt; tutar * 90 / 100 lambda'sına gider. Alttaki ok IIndirim arayüzüne gider; arayüzde Aciklama ve Uygula üyeleri vardır. Sağdaki YuzdeIndirim(10) ve EsikIndirimi(300, 50) kutularından kesikli oklar IIndirim'e döner: bu sınıflar arayüzü uygular.</desc>
      <defs>
        <marker id="c416b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="16" y="88" width="150" height="68" rx="8" />
      <text class="t-sm t-mono t-b" x="91" y="110">Sepet</text>
      <text class="t-xs t-mono" x="91" y="134">Ode(indirim)</text>

      <rect class="n-info" x="230" y="24" width="200" height="60" rx="8" />
      <text class="t-xs t-mono t-b t-on-info" x="330" y="44">Func&lt;decimal, decimal&gt;</text>
      <text class="t-xs t-on-info" x="330" y="66">bir girdi, bir çıktı</text>

      <rect class="n" x="470" y="24" width="234" height="60" rx="8" />
      <text class="t-xs t-mono" x="587" y="44">tutar =&gt; tutar * 90 / 100</text>
      <text class="t-xs t-muted" x="587" y="66">tek işlem, adı yok</text>

      <rect class="n-tip" x="230" y="146" width="200" height="84" rx="8" />
      <text class="t-xs t-mono t-b t-on-tip" x="330" y="166">IIndirim</text>
      <text class="t-xs t-mono t-on-tip" x="330" y="190">string Aciklama</text>
      <text class="t-xs t-mono t-on-tip" x="330" y="210">decimal Uygula(tutar)</text>

      <rect class="n" x="470" y="146" width="234" height="34" rx="8" />
      <text class="t-xs t-mono" x="587" y="163">YuzdeIndirim(10)</text>
      <rect class="n" x="470" y="196" width="234" height="34" rx="8" />
      <text class="t-xs t-mono" x="587" y="213">EsikIndirimi(300, 50)</text>

      <path class="l" d="M166 112 H198 V54 H228" marker-end="url(#c416b-ah)" />
      <path class="l" d="M166 132 H198 V188 H228" marker-end="url(#c416b-ah)" />
      <path class="l" d="M430 54 H468" marker-end="url(#c416b-ah)" />
      <path class="l l-dash" d="M470 163 H432" marker-end="url(#c416b-ah)" />
      <path class="l l-dash" d="M470 213 H432" marker-end="url(#c416b-ah)" />
    </svg>
  </DiagramFrame>
</template>
