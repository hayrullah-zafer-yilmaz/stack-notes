<template>
  <DiagramFrame caption="Aynı new yazımı, iki farklı sonuç. struct için new değeri doğrudan dizinin elemanına yazar; heap'te yeni bir şey oluşmaz. class için her new heap'te ayrı bir nesne üretir; dizinin elemanına yalnızca o nesnenin referansı yazılır. Ölçümde bin struct 0 bayt, bin nesne 24.000 bayt tuttu.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="opf4-title opf4-desc">
      <title id="opf4-title">struct ve class için new</title>
      <desc id="opf4-desc">Solda yapilar dizisi: her elemanın içinde doğrudan X ve Y değerleri durur; altında heap'te yeni yer ayrılmadı, 0 bayt notu. Sağda siniflar dizisi: her eleman bir referanstır ve heap'teki ayrı bir NoktaSinif nesnesine ok gösterir. Her nesne 16 baytlık çalışma zamanı bilgisi ile X ve Y alanlarından oluşur, toplam 24 bayt.</desc>
      <defs>
        <marker id="opf4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-mono" x="175" y="22">yapilar[i] = new NoktaYapi(i, i)</text>
      <text class="t-sm t-b t-mono" x="545" y="22">siniflar[i] = new NoktaSinif(i, i)</text>
      <path class="l l-thin l-dash" d="M360 36 V288" />

      <text class="t-xs t-muted t-start" x="30" y="52">yapilar dizisi (değerler içinde)</text>
      <rect class="n-ghost" x="30" y="62" width="290" height="132" rx="6" />
      <text class="t-xs t-mono t-end" x="70" y="88">[0]</text>
      <rect class="n-info" x="80" y="74" width="110" height="28" rx="4" />
      <text class="t-xs t-mono t-on-info" x="135" y="88">X = 0</text>
      <rect class="n-info" x="196" y="74" width="110" height="28" rx="4" />
      <text class="t-xs t-mono t-on-info" x="251" y="88">Y = 0</text>
      <text class="t-xs t-mono t-end" x="70" y="128">[1]</text>
      <rect class="n-info" x="80" y="114" width="110" height="28" rx="4" />
      <text class="t-xs t-mono t-on-info" x="135" y="128">X = 1</text>
      <rect class="n-info" x="196" y="114" width="110" height="28" rx="4" />
      <text class="t-xs t-mono t-on-info" x="251" y="128">Y = 1</text>
      <text class="t-xs t-mono t-end" x="70" y="168">[2]</text>
      <rect class="n-info" x="80" y="154" width="110" height="28" rx="4" />
      <text class="t-xs t-mono t-on-info" x="135" y="168">X = 2</text>
      <rect class="n-info" x="196" y="154" width="110" height="28" rx="4" />
      <text class="t-xs t-mono t-on-info" x="251" y="168">Y = 2</text>

      <rect class="n-tip" x="30" y="222" width="290" height="52" rx="6" />
      <text class="t-sm t-b t-on-tip" x="175" y="240">heap'te yeni nesne yok</text>
      <text class="t-xs t-on-tip" x="175" y="259">1000 new: 0 bayt</text>

      <text class="t-xs t-muted t-start" x="390" y="52">siniflar dizisi (referanslar)</text>
      <rect class="n-ghost" x="390" y="62" width="70" height="132" rx="6" />
      <text class="t-xs t-mono" x="412" y="88">[0]</text>
      <circle class="dot-accent" cx="440" cy="88" r="4" />
      <text class="t-xs t-mono" x="412" y="128">[1]</text>
      <circle class="dot-accent" cx="440" cy="128" r="4" />
      <text class="t-xs t-mono" x="412" y="168">[2]</text>
      <circle class="dot-accent" cx="440" cy="168" r="4" />

      <path class="l-accent" d="M444 88 H492" marker-end="url(#opf4-ah)" />
      <path class="l-accent" d="M444 128 H492" marker-end="url(#opf4-ah)" />
      <path class="l-accent" d="M444 168 H492" marker-end="url(#opf4-ah)" />

      <rect class="n-plain" x="496" y="74" width="96" height="28" rx="4" />
      <text class="t-xs t-muted" x="544" y="88">bilgi: 16 bayt</text>
      <rect class="n-accent" x="596" y="74" width="50" height="28" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="621" y="88">X = 0</text>
      <rect class="n-accent" x="648" y="74" width="50" height="28" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="673" y="88">Y = 0</text>

      <rect class="n-plain" x="496" y="114" width="96" height="28" rx="4" />
      <text class="t-xs t-muted" x="544" y="128">bilgi: 16 bayt</text>
      <rect class="n-accent" x="596" y="114" width="50" height="28" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="621" y="128">X = 1</text>
      <rect class="n-accent" x="648" y="114" width="50" height="28" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="673" y="128">Y = 1</text>

      <rect class="n-plain" x="496" y="154" width="96" height="28" rx="4" />
      <text class="t-xs t-muted" x="544" y="168">bilgi: 16 bayt</text>
      <rect class="n-accent" x="596" y="154" width="50" height="28" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="621" y="168">X = 2</text>
      <rect class="n-accent" x="648" y="154" width="50" height="28" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="673" y="168">Y = 2</text>

      <rect class="n-warn" x="390" y="222" width="308" height="52" rx="6" />
      <text class="t-sm t-b t-on-warn" x="544" y="240">her new heap'te ayrı nesne</text>
      <text class="t-xs t-on-warn" x="544" y="259">1000 new: 1000 × 24 = 24.000 bayt</text>
    </svg>
  </DiagramFrame>
</template>
