<template>
  <DiagramFrame caption="Ayrıştırıcı noktalı virgülü satır sonu gördüğü için değil, ancak bir sorunla karşılaştığında ekler. Dilbilgisine uymayan bir token, önünde satır sonu varsa, kendisi } ise ya da do-while'ın kapanış parantezinden sonra geliyorsa önüne ; eklenir (Kural 1). Kısıtlı üretimlerde satır sonu tek başına yeterlidir (Kural 3). Girdi biterken program eksikse sona ; eklenir (Kural 2). Eklenecek ; boş deyim ya da for başlığının parçası olacaksa ekleme yapılmaz.">
    <svg viewBox="0 0 720 420" role="img" aria-labelledby="d3-title d3-desc">
      <title id="d3-title">ASI karar akışı</title>
      <desc id="d3-desc">Akış şeması. Ayrıştırıcı sıradaki token'ı okur ve dilbilgisine uyup uymadığına bakar. Uyuyorsa, token kısıtlı bir üretimde ve önünde satır sonu varsa noktalı virgül eklenir (Kural 3); değilse normal devam edilir. Uymuyorsa, önünde satır sonu olup olmadığı, token'ın kapanış süslü parantezi olup olmadığı ya da do-while'ın kapanış parantezinden sonra gelip gelmediği denetlenir; hiçbiri doğru değilse SyntaxError oluşur. Biri doğruysa, eklenecek noktalı virgülün boş deyim ya da for başlığının parçası olup olmayacağına bakılır; olacaksa SyntaxError, olmayacaksa noktalı virgül eklenir (Kural 1). Ayrı bir kutu, girdi bittiğinde program eksikse sona noktalı virgül eklendiğini (Kural 2) belirtir.</desc>
      <defs>
        <marker id="d3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="d3-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="d3-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="190" y="14" width="280" height="40" rx="6" />
      <text class="t-b" x="330" y="34">Ayrıştırıcı sıradaki token'ı okur</text>
      <path class="l" d="M330 54 V80" marker-end="url(#d3-ah)" />

      <rect class="n-strong" x="190" y="84" width="280" height="44" rx="6" />
      <text class="t-b" x="330" y="106">Token dilbilgisine uyuyor mu?</text>

      <path class="l" d="M470 106 H496" marker-end="url(#d3-ah)" />
      <text class="t-xs t-muted" x="483" y="96">evet</text>
      <rect class="n-strong" x="500" y="78" width="210" height="56" rx="6" />
      <text class="t-sm t-b" x="605" y="94">Kısıtlı token mı ve</text>
      <text class="t-sm t-b" x="605" y="110">önünde satır sonu var mı?</text>
      <text class="t-xs t-muted" x="605" y="126">return, throw, break, ++, =&gt; …</text>

      <path class="l" d="M605 78 V34 H474" marker-end="url(#d3-ah)" />
      <text class="t-xs t-muted" x="540" y="24">hayır · normal devam</text>

      <path class="l-tip" d="M605 134 V166" marker-end="url(#d3-ah-tip)" />
      <text class="t-xs t-muted t-start" x="613" y="150">evet</text>
      <rect class="n-tip" x="500" y="170" width="210" height="44" rx="6" />
      <text class="t-sm t-b t-on-tip" x="605" y="186">; ekle (Kural 3)</text>
      <text class="t-xs t-on-tip" x="605" y="202">kısıtlı token'dan önce</text>

      <path class="l" d="M330 128 V156" marker-end="url(#d3-ah)" />
      <text class="t-xs t-muted t-start" x="338" y="142">hayır: hatalı token (offending token)</text>

      <rect class="n-strong" x="190" y="160" width="280" height="76" rx="6" />
      <text class="t-sm t-b" x="330" y="176">Şunlardan biri doğru mu?</text>
      <text class="t-sm t-start" x="206" y="196">• önünde en az bir satır sonu var</text>
      <text class="t-sm t-start" x="206" y="212">• token'ın kendisi } işareti</text>
      <text class="t-sm t-start" x="206" y="228">• önceki token do-while'ın )'si</text>

      <path class="l-danger" d="M190 198 H154" marker-end="url(#d3-ah-danger)" />
      <text class="t-xs t-muted" x="172" y="188">hayır</text>
      <rect class="n-danger" x="20" y="176" width="130" height="44" rx="6" />
      <text class="t-b t-on-danger" x="85" y="198">SyntaxError</text>

      <path class="l" d="M330 236 V264" marker-end="url(#d3-ah)" />
      <text class="t-xs t-muted t-start" x="338" y="250">evet</text>

      <rect class="n-strong" x="190" y="268" width="280" height="56" rx="6" />
      <text class="t-sm t-b" x="330" y="286">Eklenecek ; boş deyim ya da</text>
      <text class="t-sm t-b" x="330" y="306">for başlığının ; işareti olur mu?</text>

      <path class="l-danger" d="M190 296 H154" marker-end="url(#d3-ah-danger)" />
      <text class="t-xs t-muted" x="172" y="286">evet</text>
      <rect class="n-danger" x="20" y="274" width="130" height="44" rx="6" />
      <text class="t-b t-on-danger" x="85" y="296">SyntaxError</text>

      <path class="l-tip" d="M330 324 V352" marker-end="url(#d3-ah-tip)" />
      <text class="t-xs t-muted t-start" x="338" y="338">hayır</text>

      <rect class="n-tip" x="190" y="356" width="280" height="48" rx="6" />
      <text class="t-sm t-b t-on-tip" x="330" y="372">; ekle (Kural 1)</text>
      <text class="t-xs t-on-tip" x="330" y="390">aynı token'la ayrıştırmaya devam et</text>

      <rect class="n-info" x="500" y="262" width="210" height="72" rx="6" />
      <text class="t-sm t-b t-on-info" x="605" y="280">Girdi bitti ama</text>
      <text class="t-sm t-b t-on-info" x="605" y="298">program eksik mi?</text>
      <text class="t-xs t-on-info" x="605" y="318">sona ; eklenir (Kural 2)</text>

      <rect class="n-ghost" x="500" y="356" width="210" height="48" rx="6" />
      <text class="t-xs t-muted" x="605" y="372">Satır sonu tek başına</text>
      <text class="t-xs t-muted" x="605" y="388">; eklenmesi için yetmez</text>
    </svg>
  </DiagramFrame>
</template>
