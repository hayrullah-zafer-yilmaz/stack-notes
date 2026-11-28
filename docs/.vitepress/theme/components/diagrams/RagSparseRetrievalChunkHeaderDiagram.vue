<template>
  <DiagramFrame caption="Parçaya başlık eklemenin BM25'e etkisi. Cevabı içeren parçanın metninde sorudaki sözcüklerin hiçbiri geçmiyor; bu sözcükler yalnızca bölüm başlığında. Başlık parça metnine eklenince yurt, dışı ve harcırahı terimleri eşleşiyor ve parça birinci geliyor.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="r07d-title r07d-desc">
      <title id="r07d-title">Başlıksız ve başlıklı parçanın BM25 sonucu</title>
      <desc id="r07d-desc">Üstte soru kutusu: Yurt dışı harcırahı ne kadar? İki ok iki panele iniyor. Soldaki başlıksız indeks panelinde parça yalnızca günlük tutarın 50 avro olduğunu söylüyor ve sonuç eşleşme yok. Sağdaki başlıklı indeks panelinde parçanın başına Seyahat politikası, Yurt dışı harcırahı başlığı eklenmiş, eşleşen sözcükler vurgulu ve sonuç parçanın birinci gelmesi.</desc>
      <defs>
        <marker id="r07d-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="210" y="14" width="300" height="36" rx="8" />
      <text class="t-sm" x="360" y="32">Soru: "Yurt dışı harcırahı ne kadar?"</text>

      <path class="l" d="M300 50 L188 78" marker-end="url(#r07d-ah)" />
      <path class="l" d="M420 50 L532 78" marker-end="url(#r07d-ah)" />

      <rect class="n" x="20" y="82" width="330" height="128" rx="8" />
      <text class="t-sm t-b" x="185" y="102">Başlıksız indeks</text>
      <text class="t-xs" x="185" y="132">Günlük tutar 50 avrodur;</text>
      <text class="t-xs" x="185" y="148">konaklama bu tutara dahil değildir.</text>
      <rect class="n-danger" x="105" y="166" width="160" height="28" rx="6" />
      <text class="t-xs t-on-danger" x="185" y="180">✗ eşleşme yok</text>

      <rect class="n" x="370" y="82" width="330" height="128" rx="8" />
      <text class="t-sm t-b" x="535" y="102">Başlıklı indeks</text>
      <text class="t-xs" x="535" y="124">Seyahat politikası &gt; <tspan class="t-accent t-b">Yurt dışı harcırahı</tspan>:</text>
      <text class="t-xs" x="535" y="140">Günlük tutar 50 avrodur;</text>
      <text class="t-xs" x="535" y="156">konaklama bu tutara dahil değildir.</text>
      <rect class="n-tip" x="455" y="168" width="160" height="28" rx="6" />
      <text class="t-xs t-on-tip" x="535" y="182">✓ sp#2 birinci (2,25)</text>
    </svg>
  </DiagramFrame>
</template>
