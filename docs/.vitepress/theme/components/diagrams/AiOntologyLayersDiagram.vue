<template>
  <DiagramFrame caption="Bir ontolojinin iki katmanı. Üstteki şema katmanı (TBox) sınıfları, alt sınıf ilişkilerini, “ders verir” özelliğinin tanım ve değer kümesini ve Öğrenci ile Öğretmen'in ayrık olduğunu söyler. Alttaki veri katmanı (ABox) bireyleri tutar. Kesikli oklar yazılmamış, akıl yürütücünün şemadan çıkardığı bilgilerdir.">
    <svg viewBox="0 0 720 372" role="img" aria-labelledby="yzc7-title yzc7-desc">
      <title id="yzc7-title">Ontolojide şema katmanı ve veri katmanı</title>
      <desc id="yzc7-desc">Üst bantta sınıflar: Canlı, onun alt sınıfı Kişi, Kişi'nin alt sınıfları Öğrenci ve Öğretmen, ayrıca Ders. Öğrenci ile Öğretmen arasında kırmızı kesikli "ayrık" çizgisi, Öğretmen'den Ders'e "ders verir" oku vardır. Alt bantta Elif, Can ve Matematik bireyleri bulunur. Elif'ten Öğrenci'ye yazılmış bir "tür" oku, Can'dan Matematik'e "ders verir" oku vardır. Can'dan Öğretmen'e ve Matematik'ten Ders'e kesikli "tür" okları çıkarılmış bilgiyi gösterir.</desc>
      <defs>
        <marker id="yzc7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzc7-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzc7-ah-info" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="16" width="680" height="196" rx="8" />
      <text class="t-b t-start" x="36" y="38">TBox</text>
      <text class="t-xs t-muted t-start" x="36" y="56">şema: sınıflar</text>
      <text class="t-xs t-muted t-start" x="36" y="70">ve kurallar</text>

      <rect class="n-info" x="300" y="30" width="120" height="34" rx="6" />
      <text class="t-b t-on-info" x="360" y="47">Canlı</text>

      <rect class="n-info" x="300" y="92" width="120" height="34" rx="6" />
      <text class="t-b t-on-info" x="360" y="109">Kişi</text>
      <path class="l" d="M360 92 V68" marker-end="url(#yzc7-ah)" />
      <text class="t-xs t-muted t-start" x="370" y="80">alt sınıfı</text>

      <rect class="n-info" x="180" y="160" width="120" height="34" rx="6" />
      <text class="t-b t-on-info" x="240" y="177">Öğrenci</text>
      <rect class="n-info" x="420" y="160" width="110" height="34" rx="6" />
      <text class="t-b t-on-info" x="475" y="177">Öğretmen</text>
      <path class="l" d="M262 160 L326 130" marker-end="url(#yzc7-ah)" />
      <path class="l" d="M455 160 L394 130" marker-end="url(#yzc7-ah)" />
      <text class="t-xs t-muted t-end" x="276" y="138">alt sınıfı</text>
      <text class="t-xs t-muted t-start" x="444" y="138">alt sınıfı</text>

      <path class="l-danger l-dash" d="M300 182 H420" />
      <text class="t-xs t-danger" x="360" y="196">ayrık</text>

      <rect class="n-info" x="610" y="160" width="80" height="34" rx="6" />
      <text class="t-b t-on-info" x="650" y="177">Ders</text>
      <path class="l-accent" d="M530 177 H606" marker-end="url(#yzc7-ah-accent)" />
      <text class="t-xs t-accent" x="568" y="165">ders verir</text>

      <rect class="n-ghost" x="20" y="230" width="680" height="108" rx="8" />
      <text class="t-b t-start" x="36" y="252">ABox</text>
      <text class="t-xs t-muted t-start" x="36" y="270">veri: bireyler</text>

      <rect class="n-accent" x="190" y="282" width="100" height="34" rx="17" />
      <text class="t-b t-on-accent" x="240" y="299">Elif</text>
      <rect class="n-accent" x="425" y="282" width="100" height="34" rx="17" />
      <text class="t-b t-on-accent" x="475" y="299">Can</text>
      <rect class="n-accent" x="598" y="282" width="100" height="34" rx="17" />
      <text class="t-b t-on-accent" x="648" y="299">Matematik</text>

      <path class="l-info" d="M240 282 V198" marker-end="url(#yzc7-ah-info)" />
      <text class="t-xs t-info t-start" x="248" y="250">tür</text>
      <path class="l-info l-dash" d="M475 282 V198" marker-end="url(#yzc7-ah-info)" />
      <text class="t-xs t-info t-start" x="483" y="250">tür</text>
      <path class="l-info l-dash" d="M650 282 V198" marker-end="url(#yzc7-ah-info)" />
      <text class="t-xs t-info t-end" x="642" y="250">tür</text>
      <path class="l-accent" d="M525 299 H594" marker-end="url(#yzc7-ah-accent)" />
      <text class="t-xs t-accent" x="561" y="274">ders verir</text>

      <path class="l l-thin" d="M20 356 H48" />
      <text class="t-xs t-muted t-start" x="56" y="356">yazılmış bilgi</text>
      <path class="l l-thin l-dash" d="M160 356 H188" />
      <text class="t-xs t-muted t-start" x="196" y="356">akıl yürütücünün çıkardığı bilgi</text>
    </svg>
  </DiagramFrame>
</template>
