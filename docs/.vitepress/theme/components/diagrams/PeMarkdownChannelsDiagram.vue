<template>
  <DiagramFrame caption="Aynı Markdown cevabı, gittiği kanala göre farklı bir sorun yaratır. Sohbet arayüzü onu render eder ve görseller ile bağlantılar ağ isteğine dönüşebilir. SMS ya da sesli asistan onu render etmez ve işaretler gürültüye dönüşür. Bir web sayfasına ham olarak konduğunda içindeki HTML çalışabilir. Her kanal için kendi temizleme adımını yazın.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="pee10-title pee10-desc">
      <title id="pee10-title">Markdown cevabının gittiği üç kanal</title>
      <desc id="pee10-desc">Solda model cevabı kutusu vardır. Ondan sağa üç ok çıkar. Üstteki ok sohbet arayüzüne gider: render edilir, görsel ve bağlantılar istek yapabilir, çözüm izin listesi. Ortadaki ok SMS ya da sesli asistana gider: işaretler gürültüdür, çözüm düz metne çevirmek. Alttaki ok web sayfasına gider: ham HTML çalışabilir, çözüm kaçış ve güvenli render ayarları.</desc>
      <defs>
        <marker id="pee10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="96" width="190" height="88" rx="6" />
      <text class="t-sm t-b t-on-accent" x="115" y="116">Model cevabı</text>
      <text class="t-xs t-mono t-on-accent" x="115" y="140">## Durum</text>
      <text class="t-xs t-mono t-on-accent" x="115" y="158">**yolda** ![](...)</text>

      <path class="l" d="M210 120 C260 120 260 56 296 56" marker-end="url(#pee10-ah)" />
      <path class="l" d="M210 140 H296" marker-end="url(#pee10-ah)" />
      <path class="l" d="M210 160 C260 160 260 224 296 224" marker-end="url(#pee10-ah)" />

      <rect class="n-danger" x="300" y="20" width="400" height="72" rx="6" />
      <text class="t-sm t-b t-start t-on-danger" x="316" y="40">Sohbet arayüzü: render edilir</text>
      <text class="t-xs t-start t-on-danger" x="316" y="60">görseller ve bağlantılar ağ isteğine dönüşebilir</text>
      <text class="t-xs t-start t-on-danger" x="316" y="78">önlem: alan adı izin listesi, görselleri kaldırmak</text>

      <rect class="n-warn" x="300" y="104" width="400" height="72" rx="6" />
      <text class="t-sm t-b t-start t-on-warn" x="316" y="124">SMS ya da sesli asistan: render edilmez</text>
      <text class="t-xs t-start t-on-warn" x="316" y="144">yıldızlar ve diyez işaretleri gürültüye dönüşür</text>
      <text class="t-xs t-start t-on-warn" x="316" y="162">önlem: Markdown istememek, gerekirse düz metne çevirmek</text>

      <rect class="n-danger" x="300" y="188" width="400" height="72" rx="6" />
      <text class="t-sm t-b t-start t-on-danger" x="316" y="208">Web sayfası: ham HTML'e çevrilir</text>
      <text class="t-xs t-start t-on-danger" x="316" y="228">cevaptaki HTML ve betikler çalışabilir</text>
      <text class="t-xs t-start t-on-danger" x="316" y="246">önlem: ham HTML'i kapatmak, kaçış uygulamak</text>
    </svg>
  </DiagramFrame>
</template>
