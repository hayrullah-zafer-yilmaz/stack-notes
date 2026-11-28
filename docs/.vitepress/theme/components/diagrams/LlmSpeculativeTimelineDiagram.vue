<template>
  <DiagramFrame caption="Aynı dokuz token'lık cümle, iki yoldan. Düz üretimde büyük model dokuz kez çalışır. Spekülatif kod çözmede küçük model ucuz adımlarla taslak çıkarır, büyük model yalnızca üç kez çalışıp bu taslakları denetler. Kutuların genişliği süreyi temsil eder ve ölçek yaklaşıktır: burada taslak adımı bir hedef geçişinin beşte biri kadar çizildi.">
    <svg viewBox="0 0 720 265" role="img" aria-labelledby="lmi9-title lmi9-desc">
      <title id="lmi9-title">Düz üretim ile spekülatif kod çözmenin zaman çizelgesi</title>
      <desc id="lmi9-desc">Üst sırada düz üretim vardır: dokuz geniş hedef model kutusu art arda dizilir, her biri bir token üretir. Alt sırada spekülatif kod çözme vardır: üç tur, her turda birkaç dar taslak kutusu ve bir geniş doğrulama kutusu bulunur; turlar sırasıyla dört, iki ve üç token ekler. Alt sıra üst sıradan belirgin biçimde daha erken biter. Altta sağa doğru bir zaman oku ve renk açıklaması vardır.</desc>
      <defs>
        <marker id="lmi9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b t-start" x="10" y="64">Düz üretim</text>
      <text class="t-xs t-muted t-start" x="10" y="82">her token: 1 hedef geçişi</text>

      <rect class="n-accent" x="160" y="50" width="56" height="46" />
      <text class="t-xs t-on-accent" x="188" y="73">bugün</text>
      <rect class="n-accent" x="216" y="50" width="56" height="46" />
      <text class="t-xs t-on-accent" x="244" y="73">hava</text>
      <rect class="n-accent" x="272" y="50" width="56" height="46" />
      <text class="t-xs t-on-accent" x="300" y="73">çok</text>
      <rect class="n-accent" x="328" y="50" width="56" height="46" />
      <text class="t-xs t-on-accent" x="356" y="73">güzel</text>
      <rect class="n-accent" x="384" y="50" width="56" height="46" />
      <text class="t-xs t-on-accent" x="412" y="73">,</text>
      <rect class="n-accent" x="440" y="50" width="56" height="46" />
      <text class="t-xs t-on-accent" x="468" y="73">parka</text>
      <rect class="n-accent" x="496" y="50" width="56" height="46" />
      <text class="t-xs t-on-accent" x="524" y="73">gidelim</text>
      <rect class="n-accent" x="552" y="50" width="56" height="46" />
      <text class="t-xs t-on-accent" x="580" y="73">.</text>
      <rect class="n-accent" x="608" y="50" width="56" height="46" />
      <text class="t-xs t-on-accent" x="636" y="73">&lt;son&gt;</text>
      <text class="t-xs t-muted t-end" x="664" y="112">9 hedef geçişi</text>

      <text class="t-b t-start" x="10" y="144">Spekülatif</text>
      <text class="t-xs t-muted t-start" x="10" y="162">taslak adımları + 1 denetim</text>

      <rect class="n-strong" x="160" y="130" width="12" height="46" />
      <rect class="n-strong" x="172" y="130" width="12" height="46" />
      <rect class="n-strong" x="184" y="130" width="12" height="46" />
      <rect class="n-strong" x="196" y="130" width="12" height="46" />
      <rect class="n-accent" x="208" y="130" width="56" height="46" />
      <text class="t-sm t-b t-on-accent" x="236" y="153">+4</text>

      <rect class="n-strong" x="268" y="130" width="12" height="46" />
      <rect class="n-strong" x="280" y="130" width="12" height="46" />
      <rect class="n-strong" x="292" y="130" width="12" height="46" />
      <rect class="n-strong" x="304" y="130" width="12" height="46" />
      <rect class="n-accent" x="316" y="130" width="56" height="46" />
      <text class="t-sm t-b t-on-accent" x="344" y="153">+2</text>

      <rect class="n-strong" x="376" y="130" width="12" height="46" />
      <rect class="n-strong" x="388" y="130" width="12" height="46" />
      <rect class="n-strong" x="400" y="130" width="12" height="46" />
      <rect class="n-accent" x="412" y="130" width="56" height="46" />
      <text class="t-sm t-b t-on-accent" x="440" y="153">+3</text>

      <text class="t-xs t-muted t-start" x="480" y="153">3 hedef geçişi + 11 taslak adımı</text>

      <path class="l" d="M160 200 H700" marker-end="url(#lmi9-ah)" />
      <text class="t-xs t-muted t-end" x="700" y="216">zaman</text>

      <rect class="n-accent" x="160" y="236" width="20" height="14" />
      <text class="t-xs t-start" x="186" y="243">hedef modelin bir geçişi</text>
      <rect class="n-strong" x="400" y="236" width="20" height="14" />
      <text class="t-xs t-start" x="426" y="243">taslak modelin bir adımı (çok daha ucuz)</text>
    </svg>
  </DiagramFrame>
</template>
