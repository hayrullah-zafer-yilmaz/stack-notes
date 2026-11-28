<template>
  <DiagramFrame caption="Örnek programın sonunda bellekteki nesne ağacı. Kesik çizgili her çerçeve bir siparişin kendi parçalarını gösterir: kalem listesi ve kalemler yalnızca o siparişe aittir. Müşteri nesnesi çerçevelerin dışındadır; iki sipariş ve ayse değişkeni aynı müşteriyi gösterir. Bir sipariş erişilemez olursa çerçevesindeki her şey onunla birlikte çöp olur, müşteri olmaz.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="opf10-title opf10-desc">
      <title id="opf10-title">İki sipariş, kendi kalemleri ve paylaşılan müşteri</title>
      <desc id="opf10-desc">Solda üç değişken: ilkSiparis, ikinciSiparis ve ayse. ilkSiparis kesik çizgili bir çerçevedeki Siparis nesnesini gösterir; o Siparis bir List nesnesini, List de Kalem ve Defter kalemlerini gösterir. ikinciSiparis ikinci çerçevedeki Siparis nesnesini gösterir; onun List nesnesinde yalnızca Silgi kalemi vardır. İki Siparis nesnesinden ve ayse değişkeninden çıkan oklar, çerçevelerin dışındaki tek bir Musteri nesnesinde, Ayşe'de birleşir.</desc>
      <defs>
        <marker id="opf10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opf10-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="150" y="14" width="400" height="112" rx="8" />
      <text class="t-xs t-muted t-start" x="162" y="30">ilk siparişin parçaları</text>
      <rect class="n-accent" x="162" y="50" width="90" height="40" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="207" y="70">Siparis</text>
      <rect class="n-plain" x="282" y="50" width="96" height="40" rx="6" />
      <text class="t-xs t-mono" x="330" y="70">List&lt;Kalem&gt;</text>
      <rect class="n-accent" x="404" y="30" width="134" height="32" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="471" y="46">Kalem × 3 = 45</text>
      <rect class="n-accent" x="404" y="80" width="134" height="32" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="471" y="96">Defter × 2 = 80</text>
      <path class="l" d="M252 70 H278" marker-end="url(#opf10-ah)" />
      <path class="l" d="M378 64 H390 V46 H400" marker-end="url(#opf10-ah)" />
      <path class="l" d="M378 76 H390 V96 H400" marker-end="url(#opf10-ah)" />

      <rect class="n-ghost" x="150" y="166" width="400" height="80" rx="8" />
      <text class="t-xs t-muted t-end" x="538" y="182">ikinci siparişin parçaları</text>
      <rect class="n-accent" x="162" y="196" width="90" height="40" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="207" y="216">Siparis</text>
      <rect class="n-plain" x="282" y="196" width="96" height="40" rx="6" />
      <text class="t-xs t-mono" x="330" y="216">List&lt;Kalem&gt;</text>
      <rect class="n-accent" x="404" y="200" width="134" height="32" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="471" y="216">Silgi × 5 = 40</text>
      <path class="l" d="M252 216 H278" marker-end="url(#opf10-ah)" />
      <path class="l" d="M378 216 H400" marker-end="url(#opf10-ah)" />

      <rect class="n" x="20" y="55" width="110" height="30" rx="6" />
      <text class="t-xs t-mono" x="75" y="70">ilkSiparis</text>
      <path class="l" d="M130 70 H158" marker-end="url(#opf10-ah)" />
      <rect class="n" x="20" y="201" width="110" height="30" rx="6" />
      <text class="t-xs t-mono" x="75" y="216">ikinciSiparis</text>
      <path class="l" d="M130 216 H158" marker-end="url(#opf10-ah)" />
      <rect class="n" x="20" y="262" width="110" height="30" rx="6" />
      <text class="t-xs t-mono" x="75" y="277">ayse</text>

      <rect class="n-info" x="590" y="122" width="114" height="48" rx="6" />
      <text class="t-xs t-mono t-on-info" x="647" y="138">Musteri</text>
      <text class="t-sm t-on-info" x="647" y="156">Ayşe</text>

      <path class="l-info" d="M207 90 V138 H586" marker-end="url(#opf10-ahi)" />
      <path class="l-info" d="M220 196 V154 H586" marker-end="url(#opf10-ahi)" />
      <path class="l-info" d="M130 277 H647 V174" marker-end="url(#opf10-ahi)" />
    </svg>
  </DiagramFrame>
</template>
