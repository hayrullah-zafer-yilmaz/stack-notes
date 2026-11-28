<template>
  <DiagramFrame caption="Ayrıştırmanın ortak çıktısı. Her biçim farklı bir şey okur: HTML'de etiketler, DOCX'te XML paragrafları ve stilleri, PDF'te sayfaya yerleştirilmiş metin parçaları, CSV ve tablolarda satır ve sütunlar. Ayrıştırıcıların hepsi aynı öğe listesini üretir: türü, başlık yolu ve sayfası belli metin parçaları. Sonraki adımlar (yapıya göre parçalama, kaynak gösterme, tablo işleme) bu listeyle çalışır ve belgenin hangi biçimden geldiğini bilmek zorunda kalmaz.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r03k-title r03k-desc">
      <title id="r03k-title">Farklı biçimlerden ortak öğe listesine</title>
      <desc id="r03k-desc">Solda alt alta dört biçim kutusu: HTML etiketler, DOCX XML paragraf ve stil, PDF konumlu metin, CSV ve tablo satır ve sütun. Hepsinden ortadaki öğe listesi kutusuna ok gider. Öğe listesinde başlık, paragraf, liste ve tablo türünde örnek satırlar, başlık yolu ve sayfa bilgisiyle yer alır. Öğe listesinden sağdaki üç kutuya ok çıkar: yapıya göre parçalama, kaynak gösterme ve tabloyu bütün tutma.</desc>
      <defs>
        <marker id="r03k-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="10" y="20" width="150" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="85" y="38">HTML</text>
      <text class="t-xs t-on-info" x="85" y="56">h1, p, li, table</text>
      <rect class="n-info" x="10" y="84" width="150" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="85" y="102">DOCX</text>
      <text class="t-xs t-on-info" x="85" y="120">w:p, w:t, pStyle</text>
      <rect class="n-info" x="10" y="148" width="150" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="85" y="166">PDF</text>
      <text class="t-xs t-on-info" x="85" y="184">konumlu metin</text>
      <rect class="n-info" x="10" y="212" width="150" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="85" y="230">CSV ve tablolar</text>
      <text class="t-xs t-on-info" x="85" y="248">satır ve sütun</text>

      <path class="l" d="M160 45 L206 120" marker-end="url(#r03k-ah)" />
      <path class="l" d="M160 109 L206 132" marker-end="url(#r03k-ah)" />
      <path class="l" d="M160 173 L206 150" marker-end="url(#r03k-ah)" />
      <path class="l" d="M160 237 L206 162" marker-end="url(#r03k-ah)" />

      <rect class="n-accent" x="210" y="40" width="300" height="210" rx="10" />
      <text class="t-sm t-b t-on-accent" x="360" y="62">Öğe listesi</text>
      <text class="t-xs t-mono t-on-accent t-start" x="224" y="92">başlık(1)  İade ve Değişim</text>
      <text class="t-xs t-mono t-on-accent t-start" x="224" y="116">paragraf   [İade ve Değişim]</text>
      <text class="t-xs t-mono t-on-accent t-start" x="224" y="132">           Ürünler 14 gün…</text>
      <text class="t-xs t-mono t-on-accent t-start" x="224" y="156">başlık(2)  Hasarlı ürünler</text>
      <text class="t-xs t-mono t-on-accent t-start" x="224" y="180">liste      [… &gt; Hasarlı ürünler]</text>
      <text class="t-xs t-mono t-on-accent t-start" x="224" y="204">tablo      3 satır, 3 sütun</text>
      <text class="t-xs t-on-accent" x="360" y="232">her öğede: tür, başlık yolu, sayfa</text>

      <path class="l" d="M510 100 L556 62" marker-end="url(#r03k-ah)" />
      <path class="l" d="M510 145 H556" marker-end="url(#r03k-ah)" />
      <path class="l" d="M510 190 L556 228" marker-end="url(#r03k-ah)" />

      <rect class="n-tip" x="560" y="36" width="150" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="635" y="54">Yapıya göre</text>
      <text class="t-xs t-on-tip" x="635" y="72">parçalama</text>
      <rect class="n-tip" x="560" y="120" width="150" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="635" y="138">Kaynak gösterme</text>
      <text class="t-xs t-on-tip" x="635" y="156">bölüm ve sayfa</text>
      <rect class="n-tip" x="560" y="204" width="150" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="635" y="222">Tablo bütün</text>
      <text class="t-xs t-on-tip" x="635" y="240">kalır</text>
    </svg>
  </DiagramFrame>
</template>
