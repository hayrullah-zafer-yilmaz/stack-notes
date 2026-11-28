<template>
  <DiagramFrame caption="Küresel kapsamın iki katmanı. Klasik betiklerin üst düzeyindeki var ve function bildirimleri küresel nesneye (window, globalThis) özellik olarak eklenir; let, const ve class bildirimleri küresel bildirim katmanına girer: bütün betikler onları görür ama window üzerinde bulunmazlar. Her ES modülünün kendi kapsamı vardır; modüller küresel kapsamı okuyabilir ama ona bildirim eklemez.">
    <svg viewBox="0 0 720 366" role="img" aria-labelledby="f9-title f9-desc">
      <title id="f9-title">Küresel kapsam, klasik betikler ve modüller</title>
      <desc id="f9-desc">Üstte küresel kapsam kutusu iki katmana ayrılır. Sol katman küresel nesnedir: Math, JSON, setTimeout gibi yerleşikler ile betiklerden gelen var a ve function f burada durur; window.a değeri 1'dir. Sağ katman bildirim katmanıdır: let b, const c, class K burada durur; window.b undefined'dır. Altta solda iki klasik betik, oklarla küresel kapsama bildirim ekler. Altta sağda iki ES modülü kendi modül kapsamlarına sahiptir ve küresel kapsama yalnızca kesikli oklarla, okumak için bağlanır.</desc>
      <defs>
        <marker id="f9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="12" width="680" height="176" rx="8" />
      <text class="t-b t-start" x="36" y="32">Küresel kapsam</text>
      <text class="t-xs t-muted t-end" x="684" y="32">bütün klasik betikler paylaşır</text>

      <rect class="n-info" x="36" y="48" width="314" height="126" rx="6" />
      <text class="t-sm t-b t-start t-on-info" x="50" y="66">Nesne katmanı: küresel nesne</text>
      <text class="t-xs t-mono t-start t-on-info" x="50" y="84">window · globalThis</text>

      <rect class="n-plain" x="50" y="98" width="56" height="24" rx="4" />
      <text class="t-xs t-mono" x="78" y="110">Math</text>
      <rect class="n-plain" x="114" y="98" width="56" height="24" rx="4" />
      <text class="t-xs t-mono" x="142" y="110">JSON</text>
      <rect class="n-plain" x="178" y="98" width="96" height="24" rx="4" />
      <text class="t-xs t-mono" x="226" y="110">setTimeout</text>
      <text class="t-xs t-on-info" x="310" y="110">…</text>

      <rect class="n-accent" x="50" y="134" width="70" height="24" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="85" y="146">var a</text>
      <rect class="n-accent" x="128" y="134" width="96" height="24" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="176" y="146">function f</text>
      <text class="t-xs t-mono t-start t-on-info" x="236" y="146">window.a → 1</text>

      <rect class="n-tip" x="366" y="48" width="318" height="126" rx="6" />
      <text class="t-sm t-b t-start t-on-tip" x="380" y="66">Bildirim katmanı</text>
      <text class="t-xs t-start t-on-tip" x="380" y="84">küresel, ama küresel nesnenin dışında</text>

      <rect class="n-accent" x="380" y="110" width="80" height="24" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="420" y="122">let b</text>
      <rect class="n-accent" x="468" y="110" width="90" height="24" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="513" y="122">const c</text>
      <rect class="n-accent" x="566" y="110" width="90" height="24" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="611" y="122">class K</text>
      <text class="t-xs t-mono t-start t-on-tip" x="380" y="156">window.b → undefined</text>

      <rect class="n-plain" x="36" y="226" width="140" height="52" rx="6" />
      <text class="t-sm t-b t-mono" x="106" y="244">betik1.js</text>
      <text class="t-xs t-muted" x="106" y="264">klasik betik</text>
      <rect class="n-plain" x="196" y="226" width="140" height="52" rx="6" />
      <text class="t-sm t-b t-mono" x="266" y="244">betik2.js</text>
      <text class="t-xs t-muted" x="266" y="264">klasik betik</text>

      <path class="l" d="M106 226 V192" marker-end="url(#f9-ah)" />
      <path class="l" d="M266 226 V192" marker-end="url(#f9-ah)" />
      <text class="t-xs t-b t-start" x="114" y="208">ekler</text>
      <text class="t-xs t-b t-start" x="274" y="208">ekler</text>

      <text class="t-xs t-start t-muted" x="36" y="300">var, function → nesne katmanı</text>
      <text class="t-xs t-start t-muted" x="36" y="318">let, const, class → bildirim katmanı</text>

      <rect class="n-tip" x="380" y="226" width="146" height="104" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="453" y="244">modul-a.js</text>
      <rect class="n-plain" x="392" y="258" width="122" height="60" rx="4" />
      <text class="t-xs t-b" x="453" y="274">modül kapsamı</text>
      <text class="t-xs t-mono" x="453" y="292">var x · let y</text>
      <text class="t-xs t-muted" x="453" y="308">dışarı sızmaz</text>

      <rect class="n-tip" x="538" y="226" width="146" height="104" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="611" y="244">modul-b.js</text>
      <rect class="n-plain" x="550" y="258" width="122" height="60" rx="4" />
      <text class="t-xs t-b" x="611" y="274">modül kapsamı</text>
      <text class="t-xs t-mono" x="611" y="292">var x · let y</text>
      <text class="t-xs t-muted" x="611" y="308">dışarı sızmaz</text>

      <path class="l l-dash" d="M453 226 V192" marker-end="url(#f9-ah)" />
      <path class="l l-dash" d="M611 226 V192" marker-end="url(#f9-ah)" />
      <text class="t-xs t-b t-start" x="461" y="208">yalnızca okur</text>
      <text class="t-xs t-b t-start" x="619" y="208">yalnızca okur</text>

      <text class="t-xs t-muted" x="532" y="350">aynı adlar iki modülde çakışmaz</text>
    </svg>
  </DiagramFrame>
</template>
