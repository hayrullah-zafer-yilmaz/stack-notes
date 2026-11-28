<template>
  <DiagramFrame caption="İlk programın sonunda bellekte ne var? a ile b iki ayrı int değeridir; b'yi artırmak a'ya dokunmadı. ilk ve ikinci ise nesnenin kendisini değil, birer referans tutar ve ikisi de heap'teki aynı Sepet nesnesini gösterir. Sepet de kendi listesine yine bir referansla bağlıdır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="opf1-title opf1-desc">
      <title id="opf1-title">Değer türü değişkenleri ve referans türü değişkenleri bellekte</title>
      <desc id="opf1-desc">Solda stack bölgesinde dört değişken var: a kutusunda 5, b kutusunda 6 yazar. ilk ve ikinci kutularında yalnızca birer referans vardır; ikisinden çıkan oklar sağdaki heap bölgesinde duran tek bir Sepet nesnesine gider. Sepet nesnesinin _urunler alanından çıkan bir ok, içinde kalem yazan bir List nesnesine gider.</desc>
      <defs>
        <marker id="opf1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="135" y="24">stack: yerel değişkenler</text>
      <rect class="n-ghost" x="20" y="40" width="230" height="244" rx="8" />

      <text class="t-sm t-mono t-end" x="80" y="72">a</text>
      <rect class="n-info" x="90" y="56" width="140" height="32" rx="6" />
      <text class="t-sm t-mono t-on-info" x="160" y="72">5</text>

      <text class="t-sm t-mono t-end" x="80" y="116">b</text>
      <rect class="n-info" x="90" y="100" width="140" height="32" rx="6" />
      <text class="t-sm t-mono t-on-info" x="160" y="116">6</text>

      <text class="t-sm t-mono t-end" x="80" y="172">ilk</text>
      <rect class="n" x="90" y="156" width="140" height="32" rx="6" />
      <text class="t-xs t-muted" x="148" y="172">referans</text>
      <circle class="dot-accent" cx="214" cy="172" r="4" />

      <text class="t-sm t-mono t-end" x="80" y="216">ikinci</text>
      <rect class="n" x="90" y="200" width="140" height="32" rx="6" />
      <text class="t-xs t-muted" x="148" y="216">referans</text>
      <circle class="dot-accent" cx="214" cy="216" r="4" />

      <text class="t-xs t-muted" x="135" y="256">değer türü: kutuda değerin kendisi</text>
      <text class="t-xs t-muted" x="135" y="272">referans türü: kutuda nesnenin yeri</text>

      <text class="t-sm t-b" x="515" y="24">heap: nesneler</text>
      <rect class="n-ghost" x="330" y="40" width="370" height="244" rx="8" />

      <path class="l-accent" d="M218 172 H296 V102 H374" marker-end="url(#opf1-ah)" />
      <path class="l-accent" d="M218 216 H312 V130 H374" marker-end="url(#opf1-ah)" />

      <rect class="n-accent" x="378" y="78" width="160" height="72" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="458" y="94">Sepet</text>
      <text class="t-sm t-mono t-on-accent" x="444" y="126">_urunler</text>
      <circle class="dot" cx="514" cy="126" r="4" />

      <path class="l" d="M518 126 H624 V170" marker-end="url(#opf1-ah)" />

      <rect class="n-plain" x="560" y="174" width="128" height="56" rx="6" />
      <text class="t-xs t-mono" x="624" y="190">List&lt;string&gt;</text>
      <text class="t-sm" x="624" y="212">[ kalem ]</text>

      <text class="t-xs t-muted" x="458" y="256">tek bir Sepet nesnesi,</text>
      <text class="t-xs t-muted" x="458" y="272">ona giden iki referans</text>
    </svg>
  </DiagramFrame>
</template>
