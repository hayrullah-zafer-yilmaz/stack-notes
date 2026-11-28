<template>
  <DiagramFrame caption="Sekil kopya = daire; satırında Sekil'in kopyalama yapıcısı çalışır ve yalnızca Sekil kısmını kopyalar. Yeni nesnede Daire kısmı yoktur, bu yüzden sanal Tanim() bile Sekil'in sürümünü çalıştırır. Referansla geçirmek kopya yapmaz ve gerçek Daire nesnesini gösterir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c505b-title c505b-desc">
      <title id="c505b-title">Nesne dilimleme</title>
      <desc id="c505b-desc">Solda daire nesnesi iki katmanlı: üstte renk_ alanını taşıyan Sekil kısmı, altta yaricap_ alanını taşıyan Daire kısmı. Sağa giden ok Sekil'in kopyalama yapıcısını gösteriyor; sağdaki kopya nesnesinde yalnızca Sekil kısmı var, Daire kısmının yeri boş. Altta const Sekil referansı, kopya yapmadan soldaki gerçek daire nesnesini gösteriyor.</desc>
      <defs>
        <marker id="c505b-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c505b-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="40" y="30" width="220" height="156" rx="8" />
      <text class="t-sm t-b" x="150" y="50">daire (Daire)</text>
      <rect class="n-info" x="56" y="66" width="188" height="48" rx="6" />
      <text class="t-xs t-b t-on-info" x="150" y="82">Sekil kısmı</text>
      <text class="t-xs t-mono t-on-info" x="150" y="100">renk_ = "mavi"</text>
      <rect class="n-accent" x="56" y="124" width="188" height="48" rx="6" />
      <text class="t-xs t-b t-on-accent" x="150" y="140">Daire kısmı</text>
      <text class="t-xs t-mono t-on-accent" x="150" y="158">yaricap_ = 2.5</text>

      <path class="l-info" d="M264 90 L452 90" marker-end="url(#c505b-ahi)" />
      <text class="t-xs t-mono" x="358" y="74">Sekil kopya = daire;</text>
      <text class="t-xs t-muted" x="358" y="108">Sekil(const Sekil&amp;) çalışır</text>

      <rect class="n-strong" x="456" y="30" width="220" height="156" rx="8" />
      <text class="t-sm t-b" x="566" y="50">kopya (Sekil)</text>
      <rect class="n-info" x="472" y="66" width="188" height="48" rx="6" />
      <text class="t-xs t-b t-on-info" x="566" y="82">Sekil kısmı</text>
      <text class="t-xs t-mono t-on-info" x="566" y="100">renk_ = "mavi"</text>
      <rect class="n-ghost" x="472" y="124" width="188" height="48" rx="6" />
      <text class="t-xs t-b t-danger" x="566" y="140">Daire kısmı yok</text>
      <text class="t-xs t-mono" x="566" y="158">Tanim() → şekil, mavi</text>

      <rect class="n-tip" x="456" y="212" width="220" height="50" rx="8" />
      <text class="t-xs t-mono t-on-tip" x="566" y="229">const Sekil&amp; s</text>
      <text class="t-xs t-on-tip" x="566" y="247">kopya yok, Tanim() → daire</text>

      <path class="l-tip l-dash" d="M454 237 L150 237 L150 190" marker-end="url(#c505b-aht)" />
      <text class="t-xs t-muted" x="302" y="224">referans aynı nesneyi gösterir</text>

      <text class="t-xs t-muted" x="360" y="286">Değerle kopya taban türü kurar; referans gerçek nesneye bakar</text>
    </svg>
  </DiagramFrame>
</template>
