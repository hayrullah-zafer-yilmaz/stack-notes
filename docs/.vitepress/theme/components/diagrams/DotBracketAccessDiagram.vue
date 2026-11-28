<template>
  <DiagramFrame caption="Nokta gösteriminde noktadan sonra yazılan ad, olduğu gibi özellik anahtarı olur. Köşeli parantez gösteriminde ise parantezin içi bir ifadedir: önce hesaplanır, sonra çıkan değer özellik anahtarına (string ya da Symbol) çevrilir. Bu yüzden kullanici[1] ile kullanici['1'] aynı özelliği gösterir.">
    <svg viewBox="0 0 720 296" role="img" aria-labelledby="e6-title e6-desc">
      <title id="e6-title">Nokta ve köşeli parantez gösteriminde anahtarın bulunması</title>
      <desc id="e6-desc">Üç satır. Birinci: kullanici.ad yazıldığında ad, yazıldığı gibi anahtar olur; anahtar "ad". İkinci: alan değişkeni 'yas' iken kullanici[alan] yazıldığında önce alan ifadesi hesaplanır, değeri 'yas' çıkar, sonra ToPropertyKey ile anahtara çevrilir; anahtar "yas". Üçüncü: kullanici[1] yazıldığında 1 sayısı '1' metnine çevrilir; anahtar "1".</desc>
      <defs>
        <marker id="e6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="24" width="190" height="56" rx="6" />
      <text class="t-sm t-mono" x="115" y="52">kullanici.ad</text>
      <path class="l" d="M210 52 H236" marker-end="url(#e6-ah)" />
      <rect class="n" x="240" y="24" width="250" height="56" rx="6" />
      <text class="t-sm t-b" x="365" y="42">Nokta gösterimi (.)</text>
      <text class="t-xs t-muted" x="365" y="62">ad, yazıldığı gibi anahtar olur</text>
      <path class="l" d="M490 52 H516" marker-end="url(#e6-ah)" />
      <rect class="n-accent" x="520" y="24" width="180" height="56" rx="6" />
      <text class="t-xs t-on-accent" x="610" y="42">özellik anahtarı</text>
      <text class="t-sm t-mono t-b t-on-accent" x="610" y="62">"ad"</text>

      <rect class="n-plain" x="20" y="108" width="190" height="80" rx="6" />
      <text class="t-sm t-mono" x="115" y="136">const alan = 'yas'</text>
      <text class="t-sm t-mono" x="115" y="160">kullanici[alan]</text>
      <path class="l" d="M210 148 H236" marker-end="url(#e6-ah)" />
      <rect class="n" x="240" y="108" width="250" height="80" rx="6" />
      <text class="t-sm t-b" x="365" y="128">Köşeli parantez gösterimi ([ ])</text>
      <text class="t-xs" x="365" y="150">1. alan ifadesi hesaplanır → 'yas'</text>
      <text class="t-xs" x="365" y="170">2. ToPropertyKey: string ya da Symbol</text>
      <path class="l" d="M490 148 H516" marker-end="url(#e6-ah)" />
      <rect class="n-accent" x="520" y="120" width="180" height="56" rx="6" />
      <text class="t-xs t-on-accent" x="610" y="138">özellik anahtarı</text>
      <text class="t-sm t-mono t-b t-on-accent" x="610" y="158">"yas"</text>

      <rect class="n-plain" x="20" y="216" width="190" height="56" rx="6" />
      <text class="t-sm t-mono" x="115" y="244">kullanici[1]</text>
      <path class="l" d="M210 244 H236" marker-end="url(#e6-ah)" />
      <rect class="n" x="240" y="216" width="250" height="56" rx="6" />
      <text class="t-sm t-b" x="365" y="234">Köşeli parantez + sayı</text>
      <text class="t-xs t-muted" x="365" y="254">1 sayısı '1' metnine çevrilir</text>
      <path class="l" d="M490 244 H516" marker-end="url(#e6-ah)" />
      <rect class="n-accent" x="520" y="216" width="180" height="56" rx="6" />
      <text class="t-xs t-on-accent" x="610" y="234">özellik anahtarı</text>
      <text class="t-sm t-mono t-b t-on-accent" x="610" y="254">"1"</text>
    </svg>
  </DiagramFrame>
</template>
