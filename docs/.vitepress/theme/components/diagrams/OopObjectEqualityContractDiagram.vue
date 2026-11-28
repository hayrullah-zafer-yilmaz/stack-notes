<template>
  <DiagramFrame caption="Eşitlik sözleşmesinin üç kuralı ve bozulan bir simetri. Her nesne kendisine eşittir; x ile y'nin eşitliği iki yönde aynı sonucu verir; x = y ve y = z ise x = z olur. Sağdaki sarmalayıcı sınıf string'i tanıdığı için kod.Equals(duz) True döner, ama string sarmalayıcıyı tanımadığı için duz.Equals(kod) False döner.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="c403a-title c403a-desc">
      <title id="c403a-title">Eşitlik sözleşmesinin kuralları ve bozulan simetri</title>
      <desc id="c403a-desc">Dört panel. Yansıyan: x kutusundan kendisine dönen bir ok, x.Equals(x) her zaman true. Simetrik: x ile y arasında iki yönlü oklar, x.Equals(y) ve y.Equals(x) aynı sonucu verir. Geçişli: x'ten y'ye ve y'den z'ye oklar ile x'ten z'ye kesik bir ok. Bozulan simetri: kod kutusundan ankara metnine giden yeşil ok True, ters yöndeki kırmızı ok False.</desc>
      <defs>
        <marker id="c403a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c403a-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c403a-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="10" y="10" width="166" height="220" rx="10" />
      <rect class="n-ghost" x="188" y="10" width="166" height="220" rx="10" />
      <rect class="n-ghost" x="366" y="10" width="166" height="220" rx="10" />
      <rect class="n-ghost" x="544" y="10" width="166" height="220" rx="10" />

      <text class="t-sm t-b" x="93" y="34">Yansıyan</text>
      <text class="t-sm t-b" x="271" y="34">Simetrik</text>
      <text class="t-sm t-b" x="449" y="34">Geçişli</text>
      <text class="t-sm t-b t-danger" x="627" y="34">Bozulan simetri</text>

      <rect class="n-accent" x="68" y="100" width="50" height="36" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="93" y="118">x</text>
      <path class="l" d="M80 100 C 64 52, 122 52, 106 98" marker-end="url(#c403a-ah)" />
      <text class="t-xs t-mono" x="93" y="180">x.Equals(x)</text>
      <text class="t-xs t-muted" x="93" y="198">her zaman true</text>

      <rect class="n-accent" x="200" y="100" width="50" height="36" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="225" y="118">x</text>
      <rect class="n-accent" x="292" y="100" width="50" height="36" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="317" y="118">y</text>
      <path class="l" d="M250 110 H290" marker-end="url(#c403a-ah)" />
      <path class="l" d="M292 126 H252" marker-end="url(#c403a-ah)" />
      <text class="t-xs t-mono" x="271" y="180">x.Equals(y)</text>
      <text class="t-xs t-mono" x="271" y="198">y.Equals(x)</text>
      <text class="t-xs t-muted" x="271" y="216">aynı sonucu verir</text>

      <rect class="n-accent" x="378" y="80" width="36" height="34" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="396" y="97">x</text>
      <rect class="n-accent" x="431" y="80" width="36" height="34" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="449" y="97">y</text>
      <rect class="n-accent" x="484" y="80" width="36" height="34" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="502" y="97">z</text>
      <path class="l" d="M414 97 H429" marker-end="url(#c403a-ah)" />
      <path class="l" d="M467 97 H482" marker-end="url(#c403a-ah)" />
      <path class="l-tip l-dash" d="M396 114 C 396 156, 502 156, 502 116" marker-end="url(#c403a-aht)" />
      <text class="t-xs t-mono" x="449" y="180">x = y, y = z</text>
      <text class="t-xs t-mono t-tip" x="449" y="198">ise x = z</text>

      <rect class="n" x="556" y="96" width="52" height="40" rx="6" />
      <text class="t-xs t-mono" x="582" y="116">kod</text>
      <rect class="n" x="642" y="96" width="60" height="40" rx="6" />
      <text class="t-xs t-mono" x="672" y="116">"ankara"</text>
      <path class="l-tip" d="M608 108 H640" marker-end="url(#c403a-aht)" />
      <path class="l-danger" d="M642 124 H610" marker-end="url(#c403a-ahd)" />
      <text class="t-xs t-mono t-tip" x="627" y="180">kod.Equals(duz): True</text>
      <text class="t-xs t-mono t-danger" x="627" y="198">duz.Equals(kod): False</text>
      <text class="t-xs t-muted" x="627" y="216">string onu tanımaz</text>
    </svg>
  </DiagramFrame>
</template>
