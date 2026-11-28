<template>
  <DiagramFrame caption="Bilgi graflarına giden yoldaki başlıca adımlar. Noktalar arasındaki aralıklar yıllarla orantılı değildir. Standartlar (RDF, RDFS, OWL, SPARQL) W3C'den, büyük grafların kendisi ise topluluklardan ve şirketlerden geldi; kavramı 2012'de Google'ın duyurusu yaygınlaştırdı.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="yzc4-title yzc4-desc">
      <title id="yzc4-title">Bilgi graflarının zaman çizelgesi</title>
      <desc id="yzc4-desc">Yatay bir çizgi üzerinde dokuz olay: 1999 RDF, 2001 Anlamsal Web makalesi, 2004 RDFS ve OWL, 2007 DBpedia ve Freebase, 2008 SPARQL, 2012 Google Bilgi Grafı ve Wikidata, 2014 RDF 1.1 ve Freebase'in kapanma kararı, 2015 Wikidata sorgu servisi, 2024 GraphRAG. 2012 vurgulanmıştır.</desc>

      <path class="l-axis" d="M20 150 H700" />

      <path class="l l-thin" d="M40 104 V144" />
      <circle class="dot" cx="40" cy="150" r="6" />
      <text class="t-b" x="40" y="58">1999</text>
      <text class="t-xs t-muted" x="40" y="78">RDF ilk W3C</text>
      <text class="t-xs t-muted" x="40" y="94">tavsiyesi</text>

      <path class="l l-thin" d="M120 156 V196" />
      <circle class="dot" cx="120" cy="150" r="6" />
      <text class="t-b" x="120" y="212">2001</text>
      <text class="t-xs t-muted" x="120" y="232">Anlamsal Web</text>
      <text class="t-xs t-muted" x="120" y="248">makalesi</text>

      <path class="l l-thin" d="M200 104 V144" />
      <circle class="dot" cx="200" cy="150" r="6" />
      <text class="t-b" x="200" y="58">2004</text>
      <text class="t-xs t-muted" x="200" y="78">RDFS ve OWL</text>
      <text class="t-xs t-muted" x="200" y="94">tavsiyeleri</text>

      <path class="l l-thin" d="M280 156 V196" />
      <circle class="dot" cx="280" cy="150" r="6" />
      <text class="t-b" x="280" y="212">2007</text>
      <text class="t-xs t-muted" x="280" y="232">DBpedia ve</text>
      <text class="t-xs t-muted" x="280" y="248">Freebase</text>

      <path class="l l-thin" d="M360 104 V144" />
      <circle class="dot" cx="360" cy="150" r="6" />
      <text class="t-b" x="360" y="58">2008</text>
      <text class="t-xs t-muted" x="360" y="78">SPARQL sorgu</text>
      <text class="t-xs t-muted" x="360" y="94">dili</text>

      <path class="l-accent" d="M440 156 V196" />
      <circle class="dot-accent" cx="440" cy="150" r="7" />
      <text class="t-b t-accent" x="440" y="212">2012</text>
      <text class="t-xs t-accent" x="440" y="232">Google Bilgi Grafı,</text>
      <text class="t-xs t-accent" x="440" y="248">Wikidata</text>

      <path class="l l-thin" d="M520 104 V144" />
      <circle class="dot" cx="520" cy="150" r="6" />
      <text class="t-b" x="520" y="58">2014</text>
      <text class="t-xs t-muted" x="520" y="78">RDF 1.1, Freebase</text>
      <text class="t-xs t-muted" x="520" y="94">kapanma kararı</text>

      <path class="l l-thin" d="M600 156 V196" />
      <circle class="dot" cx="600" cy="150" r="6" />
      <text class="t-b" x="600" y="212">2015</text>
      <text class="t-xs t-muted" x="600" y="232">Wikidata sorgu</text>
      <text class="t-xs t-muted" x="600" y="248">servisi</text>

      <path class="l l-thin" d="M680 104 V144" />
      <circle class="dot" cx="680" cy="150" r="6" />
      <text class="t-b" x="680" y="58">2024</text>
      <text class="t-xs t-muted t-end" x="704" y="78">GraphRAG:</text>
      <text class="t-xs t-muted t-end" x="704" y="94">LLM ve graf</text>
    </svg>
  </DiagramFrame>
</template>
