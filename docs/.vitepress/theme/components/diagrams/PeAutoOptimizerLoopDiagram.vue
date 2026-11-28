<template>
  <DiagramFrame caption="Bir modelin başka bir modelin prompt'unu iyileştirdiği döngü, OPRO'daki düzene göre sadeleştirilmiş hali. Meta-prompt görev tanımını, birkaç örneği ve o ana kadar denenen prompt'ları puanlarıyla birlikte içerir. İyileştirici model yeni adaylar yazar, puanlayıcı onları geliştirme kümesinde dener ve puanlar geçmişe eklenir. Döngü bitince seçilen prompt yalnızca bir kez, ayrılmış test kümesinde ölçülür.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="peg3-title peg3-desc">
      <title id="peg3-title">Otomatik prompt iyileştirme döngüsü</title>
      <desc id="peg3-desc">Görev tanımı ve geçmiş kutuları meta-prompt kutusuna bağlanır. Meta-prompt iyileştirici modele gider, iyileştirici model yeni aday prompt'lar yazar. Puanlayıcı adayları eval kümesinde dener ve yeni puanlar geçmişe eklenir. Döngü bitince en iyi aday ayrılmış test kümesinde ölçülür.</desc>
      <defs>
        <marker id="peg3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="30" width="200" height="60" rx="6" />
      <text class="t-sm t-b" x="120" y="50">Görev tanımı</text>
      <text class="t-xs t-muted" x="120" y="70">ve birkaç çözülmüş örnek</text>

      <rect class="n-strong" x="20" y="130" width="200" height="60" rx="6" />
      <text class="t-sm t-b" x="120" y="150">Geçmiş</text>
      <text class="t-xs t-muted" x="120" y="170">denenen prompt'lar + puanlar</text>

      <path class="l" d="M220 60 H245 V96 H266" marker-end="url(#peg3-ah)" />
      <path class="l" d="M220 160 H245 V124 H266" marker-end="url(#peg3-ah)" />

      <rect class="n-accent" x="270" y="80" width="160" height="60" rx="6" />
      <text class="t-sm t-b t-on-accent" x="350" y="100">Meta-prompt</text>
      <text class="t-xs t-on-accent" x="350" y="120">hepsini tek metinde toplar</text>

      <path class="l" d="M430 110 H455 V60 H476" marker-end="url(#peg3-ah)" />

      <rect class="n-info" x="480" y="30" width="220" height="60" rx="6" />
      <text class="t-sm t-b t-on-info" x="590" y="50">İyileştirici model</text>
      <text class="t-xs t-on-info" x="590" y="70">yeni aday prompt'lar yazar</text>

      <path class="l" d="M590 90 V126" marker-end="url(#peg3-ah)" />

      <rect class="n-info" x="480" y="130" width="220" height="60" rx="6" />
      <text class="t-sm t-b t-on-info" x="590" y="150">Puanlayıcı</text>
      <text class="t-xs t-on-info" x="590" y="170">adayları eval kümesinde dener</text>

      <path class="l l-dash" d="M480 178 H224" marker-end="url(#peg3-ah)" />
      <text class="t-xs t-muted" x="350" y="166">yeni puanlar eklenir</text>

      <path class="l" d="M590 190 V236" marker-end="url(#peg3-ah)" />

      <rect class="n-tip" x="420" y="240" width="280" height="56" rx="6" />
      <text class="t-sm t-b t-on-tip" x="560" y="260">Döngü bitince: en iyi aday</text>
      <text class="t-xs t-on-tip" x="560" y="280">ayrılmış test kümesinde bir kez ölçülür</text>

      <rect class="n-ghost" x="20" y="240" width="360" height="56" rx="6" />
      <text class="t-sm t-b" x="200" y="260">Ne zaman durur?</text>
      <text class="t-xs t-muted" x="200" y="280">adım sınırı, bütçe ya da puan artık yükselmiyor</text>
    </svg>
  </DiagramFrame>
</template>
