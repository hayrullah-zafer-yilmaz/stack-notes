<template>
  <DiagramFrame caption="İki düzeyli hiyerarşik getirme. Sorgu önce belge özetlerinin indeksinde aranır ve en iyi belge (ya da ilk m belge) seçilir. Sonra yalnızca seçilen belgenin parçalarında aranır ve en iyi parça bağlama girer. Alttaki kesikli yol aynı sorgunun bütün parçalarda düz aranmasıdır: kısa ve benzer bir parça yanlış üründen gelebilir. Puanlar sayfadaki Python örneğinden alındı.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="r11c-title r11c-desc">
      <title id="r11c-title">Önce özetlerde, sonra parçalarda arama</title>
      <desc id="r11c-desc">Solda sorgu kutusu: B200 klimanın garanti süresi. Ok, düzey 1 sütununa gidiyor; burada A100, B200 ve K300 belgelerinin özetleri ve puanları var, B200 özeti 0,474 ile seçili. B200'den çıkan ok, düzey 2 sütununa gidiyor; burada B200'ün b1, b2 ve b3 parçaları var ve b1 garanti parçası seçili. b1'den bağlam kutusuna ok gidiyor. Altta kesikli bir yol, düz aramanın bütün parçalar arasından A100'ün a1 parçasını yani yanlış ürünü getirdiğini gösteriyor.</desc>
      <defs>
        <marker id="r11c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="r11c-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="16" y="86" width="124" height="60" rx="8" />
      <text class="t-sm t-b" x="78" y="108">Sorgu</text>
      <text class="t-xs" x="78" y="124">B200 klimanın</text>
      <text class="t-xs" x="78" y="138">garanti süresi?</text>

      <path class="l" d="M140 116 H172" marker-end="url(#r11c-ah)" />

      <text class="t-sm t-b" x="271" y="30">Düzey 1: belge özetleri</text>
      <rect class="n" x="176" y="44" width="190" height="34" rx="6" />
      <text class="t-xs t-start" x="188" y="65">A100 özeti</text>
      <text class="t-xs t-mono t-end" x="354" y="65">0,333</text>
      <rect class="n-accent" x="176" y="86" width="190" height="34" rx="6" />
      <text class="t-xs t-b t-start t-on-accent" x="188" y="107">B200 özeti</text>
      <text class="t-xs t-mono t-end t-on-accent" x="354" y="107">0,474</text>
      <rect class="n" x="176" y="128" width="190" height="34" rx="6" />
      <text class="t-xs t-start" x="188" y="149">K300 özeti</text>
      <text class="t-xs t-mono t-end" x="354" y="149">0,177</text>
      <text class="t-xs t-muted" x="271" y="182">özet indeksinde ara, belgeyi seç</text>

      <path class="l-accent" d="M366 103 H412" marker-end="url(#r11c-ah)" />

      <text class="t-sm t-b" x="511" y="30">Düzey 2: B200'ün parçaları</text>
      <rect class="n-accent" x="416" y="44" width="190" height="34" rx="6" />
      <text class="t-xs t-b t-start t-on-accent" x="428" y="65">b1 garanti süresi</text>
      <rect class="n" x="416" y="86" width="190" height="34" rx="6" />
      <text class="t-xs t-start" x="428" y="107">b2 filtre değişimi</text>
      <rect class="n" x="416" y="128" width="190" height="34" rx="6" />
      <text class="t-xs t-start" x="428" y="149">b3 dış ünite kurulumu</text>
      <text class="t-xs t-muted" x="511" y="182">yalnızca bu belgenin parçalarında ara</text>

      <path class="l-accent" d="M606 61 H638" marker-end="url(#r11c-ah)" />
      <rect class="n-tip" x="642" y="40" width="70" height="42" rx="8" />
      <text class="t-sm t-b t-on-tip" x="677" y="66">bağlam</text>

      <path class="l-warn l-dash" d="M78 146 V236 H412" marker-end="url(#r11c-ahw)" />
      <text class="t-xs t-warn" x="245" y="228">düz arama: bütün parçalar</text>
      <rect class="n-warn" x="416" y="216" width="190" height="40" rx="6" />
      <text class="t-xs t-b t-on-warn" x="511" y="233">a1 (A100) garanti süresi</text>
      <text class="t-xs t-on-warn" x="511" y="248">yanlış ürün</text>
    </svg>
  </DiagramFrame>
</template>
