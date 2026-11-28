<template>
  <DiagramFrame caption="Tembel oluşturmada yarış. Solda saf kontrol: İki iş parçacığı alanı aynı anda null görür, ikisi de yapıcıyı çalıştırır ve iki ayrı nesne oluşur. Sağda Lazy&lt;T&gt;: Değeri ilk isteyen iş parçacığı nesneyi kurar, diğeri bekler; ikisi de aynı nesneyi alır.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="c415c-title c415c-desc">
      <title id="c415c-title">Saf null kontrolü ile Lazy&lt;T&gt; karşılaştırması</title>
      <desc id="c415c-desc">Sol panelde iki iş parçacığı sütunu var. İkisinde de sırasıyla: alan null mı, evet; yapıcı çalışır; alana kendi nesnesini yazar. Panelin altında iki ayrı nesne oluştu yazan kırmızı kutu var. Sağ panelde de iki iş parçacığı sütunu var. Birincisi nesneyi kurar, ikincisi bekler; ikisi de aynı nesneyi alır. Panelin altında tek nesne yazan yeşil kutu var.</desc>
      <defs>
        <marker id="c415c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="10" width="330" height="260" rx="10" />
      <rect class="n-ghost" x="370" y="10" width="330" height="260" rx="10" />

      <text class="t-sm t-b" x="185" y="34">saf kontrol</text>
      <text class="t-xs t-muted" x="105" y="56">iş parçacığı 1</text>
      <text class="t-xs t-muted" x="265" y="56">iş parçacığı 2</text>

      <rect class="n" x="40" y="68" width="130" height="30" rx="5" />
      <text class="t-xs" x="105" y="87">null mı? evet</text>
      <rect class="n" x="200" y="68" width="130" height="30" rx="5" />
      <text class="t-xs" x="265" y="87">null mı? evet</text>
      <rect class="n" x="40" y="118" width="130" height="30" rx="5" />
      <text class="t-xs t-mono" x="105" y="137">new Katalog()</text>
      <rect class="n" x="200" y="118" width="130" height="30" rx="5" />
      <text class="t-xs t-mono" x="265" y="137">new Katalog()</text>
      <rect class="n" x="40" y="168" width="130" height="30" rx="5" />
      <text class="t-xs t-mono" x="105" y="187">_ornek = A</text>
      <rect class="n" x="200" y="168" width="130" height="30" rx="5" />
      <text class="t-xs t-mono" x="265" y="187">_ornek = B</text>
      <path class="l l-thin" d="M105 98 V115" marker-end="url(#c415c-ah)" />
      <path class="l l-thin" d="M105 148 V165" marker-end="url(#c415c-ah)" />
      <path class="l l-thin" d="M265 98 V115" marker-end="url(#c415c-ah)" />
      <path class="l l-thin" d="M265 148 V165" marker-end="url(#c415c-ah)" />

      <rect class="n-danger" x="40" y="218" width="290" height="36" rx="6" />
      <text class="t-xs t-on-danger" x="185" y="240">iki ayrı nesne: A ve B</text>

      <text class="t-sm t-b" x="535" y="34">Lazy&lt;Katalog&gt;</text>
      <text class="t-xs t-muted" x="455" y="56">iş parçacığı 1</text>
      <text class="t-xs t-muted" x="615" y="56">iş parçacığı 2</text>

      <rect class="n" x="390" y="68" width="130" height="30" rx="5" />
      <text class="t-xs t-mono" x="455" y="87">.Value</text>
      <rect class="n" x="550" y="68" width="130" height="30" rx="5" />
      <text class="t-xs t-mono" x="615" y="87">.Value</text>
      <rect class="n-accent" x="390" y="118" width="130" height="30" rx="5" />
      <text class="t-xs t-on-accent" x="455" y="137">nesneyi kurar</text>
      <rect class="n-ghost l-dash" x="550" y="118" width="130" height="30" rx="5" />
      <text class="t-xs t-muted" x="615" y="137">bekler</text>
      <rect class="n" x="390" y="168" width="130" height="30" rx="5" />
      <text class="t-xs" x="455" y="187">A</text>
      <rect class="n" x="550" y="168" width="130" height="30" rx="5" />
      <text class="t-xs" x="615" y="187">A</text>
      <path class="l l-thin" d="M455 98 V115" marker-end="url(#c415c-ah)" />
      <path class="l l-thin" d="M455 148 V165" marker-end="url(#c415c-ah)" />
      <path class="l l-thin" d="M615 98 V115" marker-end="url(#c415c-ah)" />
      <path class="l l-thin" d="M615 148 V165" marker-end="url(#c415c-ah)" />

      <rect class="n-tip" x="390" y="218" width="290" height="36" rx="6" />
      <text class="t-xs t-on-tip" x="535" y="240">tek nesne: herkes A'yı alır</text>
    </svg>
  </DiagramFrame>
</template>
