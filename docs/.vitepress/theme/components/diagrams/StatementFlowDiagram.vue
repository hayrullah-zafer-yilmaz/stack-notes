<template>
  <DiagramFrame caption="Motor satırları değil deyimleri sayar. Birinci satırda noktalı virgülle ayrılmış iki deyim vardır; ikinci ile dördüncü satır arası ise tek bir deyimdir, çünkü satır “+” ile bittiği için deyim sürmektedir. Ayrıştırma bitince deyimler yukarıdan aşağı, her biri tamamlanınca sıradaki başlayarak çalışır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="a6-title a6-desc">
      <title id="a6-title">Kaynak satırları ve deyimler</title>
      <desc id="a6-desc">Solda beş satırlık bir kod kutusu, sağda dört deyim kutusu vardır. Birinci satır iki ayrı deyime, "let a = 1;" ve "let b = 2" deyimlerine bağlanır. İkinci, üçüncü ve dördüncü satırlar bir köşeli ayraçla birleştirilip tek deyime, "let toplam = a + b + 10" deyimine bağlanır. Beşinci satır "console.log(toplam)" deyimine bağlanır. Sağda yukarıdan aşağı inen bir ok, çalışma sırasını gösterir.</desc>
      <defs>
        <marker id="a6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="a6-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="160" y="18">Kaynak satırları</text>
      <text class="t-sm t-b" x="520" y="18">Deyimler: motorun gördüğü</text>

      <rect class="n-plain" x="20" y="36" width="280" height="176" rx="6" />
      <text class="t-xs t-muted t-start" x="36" y="60">1</text>
      <text class="t-sm t-mono t-start" x="56" y="60">let a = 1; let b = 2</text>
      <text class="t-xs t-muted t-start" x="36" y="92">2</text>
      <text class="t-sm t-mono t-start" x="56" y="92">let toplam = a +</text>
      <text class="t-xs t-muted t-start" x="36" y="124">3</text>
      <text class="t-sm t-mono t-start" x="74" y="124">b +</text>
      <text class="t-xs t-muted t-start" x="36" y="156">4</text>
      <text class="t-sm t-mono t-start" x="74" y="156">10</text>
      <text class="t-xs t-muted t-start" x="36" y="188">5</text>
      <text class="t-sm t-mono t-start" x="56" y="188">console.log(toplam)</text>

      <path class="l l-thin" d="M306 60 L396 57" marker-end="url(#a6-ah)" />
      <path class="l l-thin" d="M306 60 L396 101" marker-end="url(#a6-ah)" />
      <path class="l-accent" d="M306 82 H314 V166 H306" />
      <path class="l l-thin" d="M314 124 L396 145" marker-end="url(#a6-ah)" />
      <path class="l l-thin" d="M306 188 L396 189" marker-end="url(#a6-ah)" />

      <rect class="n" x="400" y="40" width="240" height="34" rx="6" />
      <text class="t-xs t-b t-muted" x="416" y="57">1</text>
      <text class="t-sm t-mono t-start" x="432" y="57">let a = 1;</text>

      <rect class="n" x="400" y="84" width="240" height="34" rx="6" />
      <text class="t-xs t-b t-muted" x="416" y="101">2</text>
      <text class="t-sm t-mono t-start" x="432" y="101">let b = 2</text>

      <rect class="n-accent" x="400" y="128" width="240" height="34" rx="6" />
      <text class="t-xs t-b t-on-accent" x="416" y="145">3</text>
      <text class="t-sm t-mono t-on-accent t-start" x="432" y="145">let toplam = a + b + 10</text>

      <rect class="n" x="400" y="172" width="240" height="34" rx="6" />
      <text class="t-xs t-b t-muted" x="416" y="189">4</text>
      <text class="t-sm t-mono t-start" x="432" y="189">console.log(toplam)</text>

      <path class="l-accent" d="M664 44 V202" marker-end="url(#a6-ah-accent)" />
      <text class="t-xs t-accent" x="686" y="124" transform="rotate(-90 686 124)">çalışma sırası</text>

      <text class="t-xs t-muted" x="360" y="234">Satır ≠ deyim: bir satırda iki deyim olabilir, bir deyim birkaç satıra yayılabilir.</text>
    </svg>
  </DiagramFrame>
</template>
