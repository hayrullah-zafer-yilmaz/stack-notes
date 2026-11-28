<template>
  <DiagramFrame caption="Nesne yönelimli dillerin başlıca etkileşimleri. Soldaki çizgi Smalltalk'un mesajlaşma geleneğini, sağdaki çizgi Simula ve C++'ın sınıf ve statik tip geleneğini izler. Oklar yalnızca en belirgin etkileri gösterir; her dil başka birçok dilden de fikir almıştır.">
    <svg viewBox="0 0 720 352" role="img" aria-labelledby="opb5-title opb5-desc">
      <title id="opb5-title">Nesne yönelimli dillerin soy ağacı</title>
      <desc id="opb5-desc">Sketchpad ve Simula 67 Smalltalk'u etkiler. Simula 67 ayrıca Eiffel'i ve C ile birlikte C++'ı etkiler. Smalltalk ve C'den Objective-C doğar; Swift daha sonra Objective-C'nin yerini alır. C++'tan Java'ya, Java ve C++'tan C#'a oklar gider. Eiffel'den Java'ya ve C#'a kesikli oklar gider.</desc>
      <defs>
        <marker id="opb5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="115" y="12">mesajlaşma çizgisi</text>
      <text class="t-xs t-muted" x="605" y="12">sınıf ve statik tip çizgisi</text>

      <rect class="n" x="40" y="24" width="150" height="48" rx="6" />
      <text class="t-sm t-b" x="115" y="42">Sketchpad</text>
      <text class="t-xs t-muted" x="115" y="60">1963</text>

      <rect class="n-accent" x="285" y="24" width="150" height="48" rx="6" />
      <text class="t-sm t-b t-on-accent" x="360" y="42">Simula 67</text>
      <text class="t-xs t-on-accent" x="360" y="60">1967, Oslo</text>

      <rect class="n" x="530" y="24" width="150" height="48" rx="6" />
      <text class="t-sm t-b" x="605" y="42">C</text>
      <text class="t-xs t-muted" x="605" y="60">sistem programlama</text>

      <rect class="n-tip" x="40" y="114" width="150" height="48" rx="6" />
      <text class="t-sm t-b t-on-tip" x="115" y="132">Smalltalk</text>
      <text class="t-xs t-on-tip" x="115" y="150">1972–1980, Xerox PARC</text>

      <rect class="n-info" x="530" y="114" width="150" height="48" rx="6" />
      <text class="t-sm t-b t-on-info" x="605" y="132">C++</text>
      <text class="t-xs t-on-info" x="605" y="150">1985, C + Simula</text>

      <rect class="n-tip" x="40" y="204" width="150" height="48" rx="6" />
      <text class="t-sm t-b t-on-tip" x="115" y="222">Objective-C</text>
      <text class="t-xs t-on-tip" x="115" y="240">1980'ler, C + Smalltalk</text>

      <rect class="n" x="285" y="204" width="150" height="48" rx="6" />
      <text class="t-sm t-b" x="360" y="222">Eiffel</text>
      <text class="t-xs t-muted" x="360" y="240">1986, sözleşmeler</text>

      <rect class="n-info" x="530" y="204" width="150" height="48" rx="6" />
      <text class="t-sm t-b t-on-info" x="605" y="222">Java</text>
      <text class="t-xs t-on-info" x="605" y="240">1995, Sun</text>

      <rect class="n" x="40" y="294" width="150" height="48" rx="6" />
      <text class="t-sm t-b" x="115" y="312">Swift</text>
      <text class="t-xs t-muted" x="115" y="330">2014, Apple</text>

      <rect class="n-accent" x="530" y="294" width="150" height="48" rx="6" />
      <text class="t-sm t-b t-on-accent" x="605" y="312">C#</text>
      <text class="t-xs t-on-accent" x="605" y="330">2000 duyuru, 2002 1.0</text>

      <path class="l" d="M115 72 V112" marker-end="url(#opb5-ah)" />
      <path class="l" d="M320 72 L178 113" marker-end="url(#opb5-ah)" />
      <path class="l" d="M360 72 V202" marker-end="url(#opb5-ah)" />
      <path class="l" d="M400 72 L542 113" marker-end="url(#opb5-ah)" />
      <path class="l" d="M605 72 V112" marker-end="url(#opb5-ah)" />
      <path class="l" d="M115 162 V202" marker-end="url(#opb5-ah)" />
      <path class="l" d="M605 162 V202" marker-end="url(#opb5-ah)" />
      <path class="l" d="M605 252 V292" marker-end="url(#opb5-ah)" />
      <path class="l" d="M680 138 C712 138 712 318 682 318" marker-end="url(#opb5-ah)" />
      <path class="l l-dash" d="M435 228 H528" marker-end="url(#opb5-ah)" />
      <path class="l l-dash" d="M420 252 L540 293" marker-end="url(#opb5-ah)" />
      <path class="l l-dash" d="M115 252 V292" marker-end="url(#opb5-ah)" />
      <text class="t-xs t-start t-muted" x="126" y="272">yerini aldı</text>
    </svg>
  </DiagramFrame>
</template>
