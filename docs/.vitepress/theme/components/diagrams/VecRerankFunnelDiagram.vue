<template>
  <DiagramFrame caption="İki aşamalı arama. İlk aşama bütün koleksiyonu indeks sayesinde hızla tarar ve yaklaşık yüz aday bırakır; bu aşamada duyarlılık önemlidir, çünkü burada kaçan belge sonra geri gelmez. İkinci aşama yalnızca bu adayları, sorguyla birlikte okuyan daha pahalı bir modelle yeniden puanlar; bu aşamada sıralamanın tepesinin doğruluğu önemlidir. Sayılar yalnızca bir örnektir.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="vcf11-title vcf11-desc">
      <title id="vcf11-title">Getir, sonra yeniden sırala: aday hunisi</title>
      <desc id="vcf11-desc">Soldan sağa daralan dört kutu. Bir milyon belgelik koleksiyon, BM25 ya da vektör aramasıyla yüz adaya iner. Yüz aday, çapraz kodlayıcı ya da LLM yeniden sıralayıcısıyla on sonuca iner. On sonuç kullanıcıya ya da bir LLM'e gider. Her okun altında o aşamanın maliyeti yazar.</desc>
      <defs>
        <marker id="vcf11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="30" width="150" height="170" rx="8" />
      <text class="t-sm t-b" x="95" y="96">Koleksiyon</text>
      <text class="t-lg" x="95" y="122">1.000.000</text>
      <text class="t-xs t-muted" x="95" y="144">belge ya da parça</text>

      <path class="l" d="M170 115 H216" marker-end="url(#vcf11-ah)" />

      <rect class="n-info" x="220" y="55" width="150" height="120" rx="8" />
      <text class="t-sm t-b t-on-info" x="295" y="92">1. aşama</text>
      <text class="t-xs t-on-info" x="295" y="112">BM25 ve/veya vektör</text>
      <text class="t-lg t-on-info" x="295" y="140">100 aday</text>

      <path class="l" d="M370 115 H416" marker-end="url(#vcf11-ah)" />

      <rect class="n-accent" x="420" y="75" width="150" height="80" rx="8" />
      <text class="t-sm t-b t-on-accent" x="495" y="98">2. aşama</text>
      <text class="t-xs t-on-accent" x="495" y="116">yeniden sıralayıcı</text>
      <text class="t-lg t-on-accent" x="495" y="138">10 sonuç</text>

      <path class="l" d="M570 115 H606" marker-end="url(#vcf11-ah)" />

      <rect class="n-tip" x="610" y="90" width="90" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="655" y="108">Kullanıcı</text>
      <text class="t-xs t-on-tip" x="655" y="126">ya da LLM</text>

      <text class="t-xs t-muted" x="195" y="222">indeks: belge başına</text>
      <text class="t-xs t-muted" x="195" y="238">model çalışmaz</text>
      <text class="t-xs t-muted" x="395" y="222">aday başına bir</text>
      <text class="t-xs t-muted" x="395" y="238">model çalıştırması</text>
      <text class="t-xs t-b t-info" x="295" y="20">hedef: duyarlılık</text>
      <text class="t-xs t-b t-accent" x="495" y="40">hedef: tepedeki doğruluk</text>
    </svg>
  </DiagramFrame>
</template>
