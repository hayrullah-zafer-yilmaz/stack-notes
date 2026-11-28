<template>
  <DiagramFrame caption="RAG'in iki hattı. Üstteki çevrim dışı hat belgeleri yükler, ayrıştırır, temizler, parçalar, vektöre çevirir ve indekse yazar. Alttaki çevrim içi hat her istekte soruyu işler, vektöre çevirir, indekste arar, prompt'u kurar ve cevabı üretir. İki hat yalnızca indeks üzerinden buluşur. Metni normalleştiren kod ve gömme modeli iki hatta da aynı olmalıdır; aksi halde sorgu ile parçalar aynı dili konuşmaz.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="r01e-title r01e-desc">
      <title id="r01e-title">Çevrim dışı indeksleme hattı ve çevrim içi sorgu hattı</title>
      <desc id="r01e-desc">Üst sırada altı kutu: yükle, ayrıştır, temizle, parçala, göm, indekse yaz. Son kutudan ortadaki geniş indeks kutusuna bir ok iner. Alt sırada yedi kutu: soru, sorgu işle, göm, ara, prompt kur, LLM, cevap. İndeksten ara kutusuna bir ok iner. Solda turuncu bir kutu ortak dönüşümleri gösterir ve kesik çizgilerle iki sıradaki göm kutularına bağlanır.</desc>
      <defs>
        <marker id="r01e-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-info t-start" x="10" y="14">Çevrim dışı indeksleme hattı: belge değişince ya da zamanlanmış</text>

      <rect class="n-info" x="10" y="28" width="100" height="40" rx="8" />
      <text class="t-sm t-on-info" x="60" y="48">Yükle</text>
      <path class="l" d="M110 48 H124" marker-end="url(#r01e-ah)" />
      <rect class="n-info" x="128" y="28" width="100" height="40" rx="8" />
      <text class="t-sm t-on-info" x="178" y="48">Ayrıştır</text>
      <path class="l" d="M228 48 H242" marker-end="url(#r01e-ah)" />
      <rect class="n-info" x="246" y="28" width="100" height="40" rx="8" />
      <text class="t-sm t-on-info" x="296" y="48">Temizle</text>
      <path class="l" d="M346 48 H360" marker-end="url(#r01e-ah)" />
      <rect class="n-info" x="364" y="28" width="100" height="40" rx="8" />
      <text class="t-sm t-on-info" x="414" y="48">Parçala</text>
      <path class="l" d="M464 48 H478" marker-end="url(#r01e-ah)" />
      <rect class="n-info" x="482" y="28" width="100" height="40" rx="8" />
      <text class="t-sm t-on-info" x="532" y="48">Göm</text>
      <path class="l" d="M582 48 H596" marker-end="url(#r01e-ah)" />
      <rect class="n-info" x="600" y="28" width="100" height="40" rx="8" />
      <text class="t-sm t-on-info" x="650" y="48">İndekse yaz</text>

      <path class="l" d="M650 68 V158 H564" marker-end="url(#r01e-ah)" />

      <rect class="n-strong" x="160" y="130" width="400" height="56" rx="8" />
      <text class="t-sm t-b" x="360" y="150">İndeks</text>
      <text class="t-xs t-muted" x="360" y="168">parça metni, vektörler, üst veri, manifest</text>

      <rect class="n-warn" x="10" y="130" width="130" height="56" rx="8" />
      <text class="t-sm t-b t-on-warn" x="75" y="150">Ortak dönüşüm</text>
      <text class="t-xs t-on-warn" x="75" y="168">aynı kod, aynı model</text>
      <path class="l l-warn l-dash" d="M75 130 V100 H532 V72" />
      <path class="l l-warn l-dash" d="M75 186 V212 H258 V236" />

      <path class="l" d="M360 186 V236" marker-end="url(#r01e-ah)" />
      <text class="t-xs t-muted t-start" x="368" y="212">okur</text>

      <rect class="n-accent" x="10" y="240" width="88" height="40" rx="8" />
      <text class="t-sm t-on-accent" x="54" y="260">Soru</text>
      <path class="l" d="M98 260 H108" marker-end="url(#r01e-ah)" />
      <rect class="n-accent" x="112" y="240" width="88" height="40" rx="8" />
      <text class="t-sm t-on-accent" x="156" y="260">Sorgu işle</text>
      <path class="l" d="M200 260 H210" marker-end="url(#r01e-ah)" />
      <rect class="n-accent" x="214" y="240" width="88" height="40" rx="8" />
      <text class="t-sm t-on-accent" x="258" y="260">Göm</text>
      <path class="l" d="M302 260 H312" marker-end="url(#r01e-ah)" />
      <rect class="n-accent" x="316" y="240" width="88" height="40" rx="8" />
      <text class="t-sm t-on-accent" x="360" y="260">Ara</text>
      <path class="l" d="M404 260 H414" marker-end="url(#r01e-ah)" />
      <rect class="n-accent" x="418" y="240" width="88" height="40" rx="8" />
      <text class="t-sm t-on-accent" x="462" y="260">Prompt kur</text>
      <path class="l" d="M506 260 H516" marker-end="url(#r01e-ah)" />
      <rect class="n-accent" x="520" y="240" width="88" height="40" rx="8" />
      <text class="t-sm t-on-accent" x="564" y="260">LLM</text>
      <path class="l" d="M608 260 H618" marker-end="url(#r01e-ah)" />
      <rect class="n-tip" x="622" y="240" width="88" height="40" rx="8" />
      <text class="t-sm t-on-tip" x="666" y="260">Cevap</text>

      <text class="t-xs t-b t-accent t-start" x="10" y="304">Çevrim içi sorgu hattı: her istekte, gecikme bütçesi içinde</text>
    </svg>
  </DiagramFrame>
</template>
