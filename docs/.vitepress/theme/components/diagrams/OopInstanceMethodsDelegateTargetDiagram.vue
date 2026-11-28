<template>
  <DiagramFrame caption="sayac değişkenine Salon nesnesi verildikten sonraki durum. Metot grubundan oluşturulan bagli temsilcisi, bağlandığı andaki nesneyi Target özelliğinde tutar ve Mutfak'a bağlı kalır. Lambda ise sayac değişkeninin kendisini yakalar: Derleyici değişkeni gizli bir kapanış nesnesine taşır ve lambdanın Target'ı bu nesne olur. Değişken Salon'u gösterdiği için lambda Salon'u artırır.">
    <svg viewBox="0 0 720 292" role="img" aria-labelledby="c309b-title c309b-desc">
      <title id="c309b-title">Metot grubu temsilcisi ile lambda temsilcisinin neyi tuttuğu</title>
      <desc id="c309b-desc">Solda iki değişken var: bagli ve lambda. bagli, Method özelliği Sayac.Artir olan bir Action nesnesini gösterir; bu nesnenin Target özelliği Mutfak adlı Sayac nesnesini gösterir. lambda, Method özelliği lambda gövdesi olan başka bir Action nesnesini gösterir; onun Target özelliği derleyicinin ürettiği kapanış nesnesini gösterir. Kapanış nesnesindeki sayac alanı, Salon adlı Sayac nesnesini gösterir.</desc>
      <defs>
        <marker id="c309b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c309b-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c309b-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-mono t-muted" x="260" y="18">Action bagli = sayac.Artir;</text>
      <text class="t-xs t-mono t-muted" x="260" y="156">Action lambda = () =&gt; sayac.Artir();</text>

      <rect class="n" x="16" y="62" width="112" height="36" rx="6" />
      <text class="t-sm t-mono t-b" x="72" y="80">bagli</text>
      <rect class="n" x="16" y="198" width="112" height="36" rx="6" />
      <text class="t-sm t-mono t-b" x="72" y="216">lambda</text>

      <rect class="n-accent" x="160" y="32" width="200" height="96" rx="8" />
      <text class="t-sm t-b t-on-accent" x="260" y="52">Action nesnesi</text>
      <text class="t-xs t-mono t-on-accent" x="260" y="78">Method = Sayac.Artir</text>
      <text class="t-xs t-on-accent" x="260" y="104">Target</text>

      <rect class="n-info" x="160" y="170" width="200" height="96" rx="8" />
      <text class="t-sm t-b t-on-info" x="260" y="190">Action nesnesi</text>
      <text class="t-xs t-on-info" x="260" y="216">Method = lambda gövdesi</text>
      <text class="t-xs t-on-info" x="260" y="242">Target</text>

      <rect class="n-strong" x="392" y="170" width="150" height="96" rx="8" />
      <text class="t-sm t-b" x="467" y="190">kapanış nesnesi</text>
      <text class="t-xs t-mono t-muted" x="467" y="214">&lt;&gt;c__DisplayClass0_0</text>
      <text class="t-xs t-mono" x="467" y="242">sayac</text>
      <text class="t-xs t-muted" x="467" y="282">sayac değişkeni burada yaşar</text>

      <rect class="n" x="576" y="36" width="128" height="72" rx="8" />
      <text class="t-xs t-muted" x="640" y="58">Sayac nesnesi</text>
      <text class="t-sm t-mono t-b" x="640" y="84">Mutfak (1)</text>

      <rect class="n" x="576" y="182" width="128" height="72" rx="8" />
      <text class="t-xs t-muted" x="640" y="204">Sayac nesnesi</text>
      <text class="t-sm t-mono t-b" x="640" y="230">Salon (1)</text>

      <path class="l" d="M128 80 H158" marker-end="url(#c309b-ah)" />
      <path class="l" d="M128 216 H158" marker-end="url(#c309b-ah)" />
      <path class="l-accent" d="M284 104 H470 V72 H574" marker-end="url(#c309b-aha)" />
      <path class="l-info" d="M284 242 H390" marker-end="url(#c309b-ahi)" />
      <path class="l-info" d="M490 242 H556 V218 H574" marker-end="url(#c309b-ahi)" />
    </svg>
  </DiagramFrame>
</template>
