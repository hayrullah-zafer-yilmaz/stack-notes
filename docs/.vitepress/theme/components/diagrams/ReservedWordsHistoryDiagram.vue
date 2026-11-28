<template>
  <DiagramFrame caption="Ayrılmış sözcük listesinin değişimi. ES3, Java'dan esinlenen uzun bir “gelecek için ayrılmış” listesi taşıyordu. ES5 bu listeyi kısalttı, bir kısmını yalnızca katı moda bıraktı ve ayrılmış sözcükleri özellik adı olarak serbest bıraktı. ES2015 ve ES2017, yeni sözcükleri eski kodu bozmamak için bağlamsal olarak ekledi.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="b8-title b8-desc">
      <title id="b8-title">Ayrılmış sözcüklerin tarihçesi</title>
      <desc id="b8-desc">Soldan sağa dört dönemli zaman çizelgesi. ES3, 1999: abstract, boolean, int, goto gibi Java kökenli uzun bir gelecek listesi; özellik adı olarak da yasak. ES5, 2009: Java tipleri serbest kaldı; implements, let, private, static, yield gibi sözcükler yalnızca katı modda ayrıldı; obj.class geçerli oldu. ES2015: let, const, class, import, export, yield görev aldı; modüllerde await ayrıldı. ES2017: async fonksiyonlarda await anahtar sözcük oldu, async ise ayrılmadı.</desc>

      <path class="l-axis" d="M30 50 H690" />
      <circle class="dot-accent" cx="90" cy="50" r="6" />
      <circle class="dot-accent" cx="270" cy="50" r="6" />
      <circle class="dot-accent" cx="450" cy="50" r="6" />
      <circle class="dot-accent" cx="630" cy="50" r="6" />
      <text class="t-sm t-b" x="90" y="24">ES3 · 1999</text>
      <text class="t-sm t-b" x="270" y="24">ES5 · 2009</text>
      <text class="t-sm t-b" x="450" y="24">ES2015</text>
      <text class="t-sm t-b" x="630" y="24">ES2017</text>

      <path class="l l-thin" d="M90 56 V76" />
      <path class="l l-thin" d="M270 56 V76" />
      <path class="l l-thin" d="M450 56 V76" />
      <path class="l l-thin" d="M630 56 V76" />

      <rect class="n-warn" x="10" y="76" width="160" height="240" rx="8" />
      <text class="t-xs t-b t-on-warn" x="90" y="96">Uzun “gelecek” listesi</text>
      <text class="t-xs t-on-warn" x="90" y="112">(Java'dan esinlenme)</text>
      <text class="t-xs t-mono t-on-warn" x="90" y="136">abstract boolean</text>
      <text class="t-xs t-mono t-on-warn" x="90" y="152">byte char double</text>
      <text class="t-xs t-mono t-on-warn" x="90" y="168">final float goto</text>
      <text class="t-xs t-mono t-on-warn" x="90" y="184">int long native</text>
      <text class="t-xs t-mono t-on-warn" x="90" y="200">short synchronized</text>
      <text class="t-xs t-mono t-on-warn" x="90" y="216">throws transient</text>
      <text class="t-xs t-mono t-on-warn" x="90" y="232">volatile …</text>
      <text class="t-xs t-on-warn" x="90" y="264">Özellik adı olarak</text>
      <text class="t-xs t-on-warn" x="90" y="280">da yasak:</text>
      <text class="t-xs t-mono t-on-warn" x="90" y="298">p['catch'] zorunlu</text>

      <rect class="n-info" x="190" y="76" width="160" height="240" rx="8" />
      <text class="t-xs t-b t-on-info" x="270" y="96">Liste kısaldı</text>
      <text class="t-xs t-on-info" x="270" y="112">Java tipleri serbest</text>
      <text class="t-xs t-b t-on-info" x="270" y="140">Yalnızca katı modda:</text>
      <text class="t-xs t-mono t-on-info" x="270" y="158">implements interface</text>
      <text class="t-xs t-mono t-on-info" x="270" y="174">let package private</text>
      <text class="t-xs t-mono t-on-info" x="270" y="190">protected public</text>
      <text class="t-xs t-mono t-on-info" x="270" y="206">static yield</text>
      <text class="t-xs t-on-info" x="270" y="238">Özellik adı serbest:</text>
      <text class="t-xs t-mono t-on-info" x="270" y="256">p.catch · o.class</text>
      <text class="t-xs t-on-info" x="270" y="282">debugger deyim oldu</text>

      <rect class="n-accent" x="370" y="76" width="160" height="240" rx="8" />
      <text class="t-xs t-b t-on-accent" x="450" y="96">Ayrılanlar görev aldı</text>
      <text class="t-xs t-mono t-on-accent" x="450" y="120">let const class</text>
      <text class="t-xs t-mono t-on-accent" x="450" y="136">extends super</text>
      <text class="t-xs t-mono t-on-accent" x="450" y="152">import export yield</text>
      <text class="t-xs t-b t-on-accent" x="450" y="182">Yeni bağlamsal:</text>
      <text class="t-xs t-mono t-on-accent" x="450" y="200">of static as from</text>
      <text class="t-xs t-mono t-on-accent" x="450" y="216">new.target</text>
      <text class="t-xs t-b t-on-accent" x="450" y="246">Modüllerde ayrıldı:</text>
      <text class="t-xs t-mono t-on-accent" x="450" y="264">await</text>
      <text class="t-xs t-on-accent" x="450" y="290">enum hala görevsiz</text>

      <rect class="n-tip" x="550" y="76" width="160" height="240" rx="8" />
      <text class="t-xs t-b t-on-tip" x="630" y="96">async / await</text>
      <text class="t-xs t-on-tip" x="630" y="120">async fonksiyonların</text>
      <text class="t-xs t-on-tip" x="630" y="136">içinde await</text>
      <text class="t-xs t-on-tip" x="630" y="152">anahtar sözcük oldu</text>
      <text class="t-xs t-b t-on-tip" x="630" y="182">async ayrılmadı:</text>
      <text class="t-xs t-mono t-on-tip" x="630" y="200">let async = 1  ✓</text>
      <text class="t-xs t-b t-on-tip" x="630" y="236">Sonra (ES2020–22):</text>
      <text class="t-xs t-mono t-on-tip" x="630" y="254">import.meta</text>
      <text class="t-xs t-on-tip" x="630" y="270">modülde üst düzey</text>
      <text class="t-xs t-mono t-on-tip" x="630" y="286">await</text>
    </svg>
  </DiagramFrame>
</template>
