<template>
  <DiagramFrame caption="Kendi değerlendirme kümenizle model karşılaştırma. Gerçek sorgular ve belge koleksiyonu, birden çok sistemden toplanan adaylar üzerinden etiketlenir. Sabit ve sürümlenmiş bu küme her aday modelle çalıştırılır; ölçüler hem ortalama olarak hem sorgu sorgu karşılaştırılır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="vcd21-title vcd21-desc">
      <title id="vcd21-title">Kendi değerlendirme kümenizi kurmak ve kullanmak</title>
      <desc id="vcd21-desc">Soldan sağa akış. Gerçek sorgular ve belge koleksiyonu kutuları, aday toplama kutusuna gider: birkaç model ve anahtar sözcük araması. Oradan ilgililik etiketleri kutusuna: 0, 1, 2 dereceleri. Etiketlerle birlikte sabit değerlendirme kümesi v1 oluşur. Küme model A ve model B ile çalıştırılır ve ölçüler kutusuna gider: recall@k, MRR, nDCG@k, ortalama ve sorgu düzeyinde.</desc>
      <defs>
        <marker id="vcd21-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="30" width="130" height="52" rx="8" />
      <text class="t-sm t-b" x="85" y="50">gerçek sorgular</text>
      <text class="t-xs t-muted" x="85" y="68">arama kayıtları</text>
      <rect class="n" x="20" y="100" width="130" height="52" rx="8" />
      <text class="t-sm t-b" x="85" y="120">belgeler</text>
      <text class="t-xs t-muted" x="85" y="138">parçalar</text>

      <path class="l" d="M150 56 H168 V91 H182" marker-end="url(#vcd21-ah)" />
      <path class="l" d="M150 126 H168 V91" />

      <rect class="n-info" x="188" y="56" width="150" height="70" rx="8" />
      <text class="t-sm t-b t-on-info" x="263" y="78">aday toplama</text>
      <text class="t-xs t-on-info" x="263" y="98">birkaç model +</text>
      <text class="t-xs t-on-info" x="263" y="114">anahtar sözcük araması</text>
      <path class="l" d="M338 91 H362" marker-end="url(#vcd21-ah)" />

      <rect class="n-warn" x="368" y="56" width="150" height="70" rx="8" />
      <text class="t-sm t-b t-on-warn" x="443" y="78">ilgililik etiketleri</text>
      <text class="t-xs t-on-warn" x="443" y="98">0 ilgisiz · 1 kısmen</text>
      <text class="t-xs t-on-warn" x="443" y="114">2 tam cevap</text>
      <path class="l" d="M518 91 H542" marker-end="url(#vcd21-ah)" />

      <rect class="n-accent" x="548" y="56" width="152" height="70" rx="8" />
      <text class="t-sm t-b t-on-accent" x="624" y="78">değerlendirme</text>
      <text class="t-sm t-b t-on-accent" x="624" y="96">kümesi v1</text>
      <text class="t-xs t-on-accent" x="624" y="114">sabit, sürümlü</text>

      <path class="l" d="M624 126 V150 H480 V170" marker-end="url(#vcd21-ah)" />
      <path class="l" d="M624 150 V170" marker-end="url(#vcd21-ah)" />

      <rect class="n" x="410" y="176" width="140" height="52" rx="8" />
      <text class="t-sm t-b" x="480" y="196">model A</text>
      <text class="t-xs t-muted" x="480" y="214">sıralı sonuçlar</text>
      <rect class="n" x="560" y="176" width="140" height="52" rx="8" />
      <text class="t-sm t-b" x="630" y="196">model B</text>
      <text class="t-xs t-muted" x="630" y="214">sıralı sonuçlar</text>

      <path class="l" d="M410 202 H368" marker-end="url(#vcd21-ah)" />

      <rect class="n-tip" x="20" y="170" width="342" height="64" rx="8" />
      <text class="t-sm t-b t-on-tip" x="191" y="190">ölçüler: recall@k · MRR · nDCG@k</text>
      <text class="t-xs t-on-tip" x="191" y="212">ortalama ve sorgu sorgu karşılaştırma</text>
    </svg>
  </DiagramFrame>
</template>
