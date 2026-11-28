<template>
  <DiagramFrame caption="Bir RAG sisteminin bileşenleri. Üst sırada çevrim dışı çalışan indeksleme bileşenleri belgeleri kaynaklarından alıp parçalar, vektöre çevirir ve indekse yazar. Alt sırada her istekte çalışan bileşenler soruya göre indeksten aday parçaları getirir, isteğe bağlı olarak yeniden sıralar, prompt'u kurar, cevabı üretir ve denetler. İki sırayı bağlayan tek şey indekstir. Yetki, kayıt, önbellek ve değerlendirme bütün bileşenleri kesen ortak işlerdir.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="r01c-title r01c-desc">
      <title id="r01c-title">RAG mimarisinin bileşenleri</title>
      <desc id="r01c-desc">Üst sıra, çevrim dışı: kaynaklar, veri alımı, gömme modeli ve indeks, oklarla soldan sağa bağlı. Alt sıra, çevrim içi: kullanıcı, getirici, yeniden sıralayıcı, prompt kurucu, LLM ve denetim. İndeksten getiriciye bir ok iner. Denetimden kullanıcıya alttan dönen bir ok cevap ve kaynakları taşır. En altta kesik çizgili bir şerit ortak işleri sayar: yetki denetimi, kayıt ve izleme, önbellek, değerlendirme.</desc>
      <defs>
        <marker id="r01c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-info t-start" x="20" y="16">Çevrim dışı: indeksleme</text>

      <rect class="n" x="20" y="30" width="120" height="50" rx="8" />
      <text class="t-sm t-b" x="80" y="48">Kaynaklar</text>
      <text class="t-xs t-muted" x="80" y="66">dosya, web, API</text>
      <path class="l" d="M140 55 H186" marker-end="url(#r01c-ah)" />

      <rect class="n-info" x="190" y="30" width="140" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="260" y="48">Veri alımı</text>
      <text class="t-xs t-on-info" x="260" y="66">ayrıştır, parçala</text>
      <path class="l" d="M330 55 H376" marker-end="url(#r01c-ah)" />

      <rect class="n-info" x="380" y="30" width="130" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="445" y="48">Gömme modeli</text>
      <text class="t-xs t-on-info" x="445" y="66">parçayı vektöre</text>
      <path class="l" d="M510 55 H556" marker-end="url(#r01c-ah)" />

      <rect class="n-strong" x="560" y="30" width="140" height="50" rx="8" />
      <text class="t-sm t-b" x="630" y="48">İndeks</text>
      <text class="t-xs t-muted" x="630" y="66">vektör + üst veri</text>

      <path class="l" d="M630 80 V125 H185 V166" marker-end="url(#r01c-ah)" />
      <text class="t-xs t-muted" x="408" y="114">getirici indeksi okur</text>

      <text class="t-xs t-b t-accent t-start" x="10" y="152">Çevrim içi: her istek</text>

      <rect class="n" x="10" y="170" width="90" height="50" rx="8" />
      <text class="t-sm t-b" x="55" y="188">Kullanıcı</text>
      <text class="t-xs t-muted" x="55" y="206">soru</text>
      <path class="l" d="M100 195 H126" marker-end="url(#r01c-ah)" />

      <rect class="n-info" x="130" y="170" width="110" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="185" y="188">Getirici</text>
      <text class="t-xs t-on-info" x="185" y="206">ilk k aday</text>
      <path class="l" d="M240 195 H258" marker-end="url(#r01c-ah)" />

      <rect class="n-ghost" x="262" y="170" width="136" height="50" rx="8" />
      <text class="t-sm t-b" x="330" y="188">Yeniden sıralayıcı</text>
      <text class="t-xs t-muted" x="330" y="206">isteğe bağlı</text>
      <path class="l" d="M398 195 H416" marker-end="url(#r01c-ah)" />

      <rect class="n-accent" x="420" y="170" width="112" height="50" rx="8" />
      <text class="t-sm t-b t-on-accent" x="476" y="188">Prompt kurucu</text>
      <text class="t-xs t-on-accent" x="476" y="206">bağlam + soru</text>
      <path class="l" d="M532 195 H550" marker-end="url(#r01c-ah)" />

      <rect class="n-accent" x="554" y="170" width="70" height="50" rx="8" />
      <text class="t-sm t-b t-on-accent" x="589" y="188">LLM</text>
      <text class="t-xs t-on-accent" x="589" y="206">üretim</text>
      <path class="l" d="M624 195 H636" marker-end="url(#r01c-ah)" />

      <rect class="n-tip" x="640" y="170" width="74" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="677" y="188">Denetim</text>
      <text class="t-xs t-on-tip" x="677" y="206">atıf, biçim</text>

      <path class="l" d="M677 220 V246 H55 V224" marker-end="url(#r01c-ah)" />
      <text class="t-xs t-muted" x="366" y="258">cevap ve kaynaklar</text>

      <rect class="n-ghost" x="10" y="280" width="704" height="36" rx="8" />
      <text class="t-xs" x="362" y="298">Bütün bileşenleri kesen ortak işler: yetki denetimi, kayıt ve izleme, önbellek, değerlendirme</text>
    </svg>
  </DiagramFrame>
</template>
