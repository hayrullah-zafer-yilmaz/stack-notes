<template>
  <DiagramFrame caption="Üç ajan modeli yan yana. Her şeyi bilen ajan eylemlerinin gerçek sonucunu önceden bilir; böyle bir ajan yoktur. Mükemmel rasyonel ajan bildiklerine göre beklenen başarımı en yüksek eylemi seçer, ama bunun için sınırsız hesap gücü gerekir. Sınırlı rasyonel ajan, zamanı ve hesap gücü yettiğince iyi bir seçim yapar.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="yzg10-title yzg10-desc">
      <title id="yzg10-title">Her şeyi bilen, mükemmel rasyonel ve sınırlı rasyonel ajan</title>
      <desc id="yzg10-desc">Üç sütunlu bir karşılaştırma tablosu vardır: her şeyi bilen, mükemmel rasyonel ve sınırlı rasyonel ajan. Satırlar ajanın bildiklerini, hesap gücünü, seçtiği eylemi ve gerçekte var olup olmadığını karşılaştırır.</desc>

      <rect class="n-ghost" x="180" y="20" width="170" height="48" rx="6" />
      <text class="t-b" x="265" y="38">Her şeyi bilen</text>
      <text class="t-xs t-muted" x="265" y="56">(omniscient)</text>
      <rect class="n-info" x="358" y="20" width="170" height="48" rx="6" />
      <text class="t-b t-on-info" x="443" y="38">Mükemmel rasyonel</text>
      <text class="t-xs t-on-info" x="443" y="56">(perfect rationality)</text>
      <rect class="n-tip" x="536" y="20" width="170" height="48" rx="6" />
      <text class="t-b t-on-tip" x="621" y="38">Sınırlı rasyonel</text>
      <text class="t-xs t-on-tip" x="621" y="56">(bounded rationality)</text>

      <text class="t-sm t-b t-end" x="168" y="101">Bildikleri</text>
      <rect class="n" x="180" y="76" width="170" height="50" rx="6" />
      <text class="t-xs" x="265" y="93">eylemin gerçek</text>
      <text class="t-xs" x="265" y="109">sonucunu önceden</text>
      <rect class="n" x="358" y="76" width="170" height="50" rx="6" />
      <text class="t-xs" x="443" y="93">algı dizisi ve</text>
      <text class="t-xs" x="443" y="109">önceden bildikleri</text>
      <rect class="n" x="536" y="76" width="170" height="50" rx="6" />
      <text class="t-xs" x="621" y="93">algı dizisi ve</text>
      <text class="t-xs" x="621" y="109">önceden bildikleri</text>

      <text class="t-sm t-b t-end" x="168" y="157">Hesap gücü</text>
      <rect class="n" x="180" y="132" width="170" height="50" rx="6" />
      <text class="t-xs" x="265" y="157">sınırsız</text>
      <rect class="n" x="358" y="132" width="170" height="50" rx="6" />
      <text class="t-xs" x="443" y="157">sınırsız</text>
      <rect class="n" x="536" y="132" width="170" height="50" rx="6" />
      <text class="t-xs" x="621" y="149">sınırlı: zaman,</text>
      <text class="t-xs" x="621" y="165">bellek, işlemci</text>

      <text class="t-sm t-b t-end" x="168" y="213">Seçtiği eylem</text>
      <rect class="n" x="180" y="188" width="170" height="50" rx="6" />
      <text class="t-xs" x="265" y="205">sonucu en iyi</text>
      <text class="t-xs" x="265" y="221">olan eylem</text>
      <rect class="n" x="358" y="188" width="170" height="50" rx="6" />
      <text class="t-xs" x="443" y="205">beklenen başarımı</text>
      <text class="t-xs" x="443" y="221">en yüksek eylem</text>
      <rect class="n" x="536" y="188" width="170" height="50" rx="6" />
      <text class="t-xs" x="621" y="205">yeterince iyi eylem</text>
      <text class="t-xs" x="621" y="221">(satisficing)</text>

      <text class="t-sm t-b t-end" x="168" y="269">Gerçekte var mı?</text>
      <rect class="n" x="180" y="244" width="170" height="50" rx="6" />
      <text class="t-xs" x="265" y="269">hayır</text>
      <rect class="n" x="358" y="244" width="170" height="50" rx="6" />
      <text class="t-xs" x="443" y="261">yalnızca küçük</text>
      <text class="t-xs" x="443" y="277">problemlerde</text>
      <rect class="n" x="536" y="244" width="170" height="50" rx="6" />
      <text class="t-xs" x="621" y="261">evet: insanlar ve</text>
      <text class="t-xs" x="621" y="277">gerçek ajanlar</text>
    </svg>
  </DiagramFrame>
</template>
