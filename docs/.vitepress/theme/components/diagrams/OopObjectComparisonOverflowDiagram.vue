<template>
  <DiagramFrame caption="int aralığında a - b ile karşılaştırma. a, int.MinValue'dur; a - 5 aralığın sol ucundan taşar ve sağ uçtan geri girer, sonuç 2147483643 olur. Pozitif sonuç sıralamaya a'nın 5'ten büyük olduğunu söyler. a.CompareTo(b) taşmaz, yalnızca işaret döndürür: -1, yani a önce gelir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="c404a-title c404a-desc">
      <title id="c404a-title">a - b karşılaştırmasında int taşması</title>
      <desc id="c404a-desc">Bir sayı doğrusu: solda int.MinValue (-2147483648), ortada 0, sağda int.MaxValue (2147483647). a noktası en solda, b = 5 ortada. Kırmızı bir ok a'dan aşağı inip doğrunun altından sağ uca gider ve 2147483643 noktasına çıkar: a - b taşmıştır. Altta iki kutu: a - b sonucu 2147483643, pozitif, a sona gider; a.CompareTo(b) sonucu -1, negatif, a başa gelir.</desc>
      <defs>
        <marker id="c404a-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-axis" d="M60 60 H660" />
      <path class="l-thin" d="M360 54 V66" />

      <circle class="dot-accent" cx="60" cy="60" r="6" />
      <circle class="dot-accent" cx="366" cy="60" r="6" />
      <circle class="dot" cx="652" cy="60" r="6" />

      <text class="t-xs t-mono t-b" x="60" y="38">a</text>
      <text class="t-xs t-mono t-b" x="378" y="38">b = 5</text>
      <text class="t-xs t-mono t-danger" x="620" y="38">a - b</text>

      <text class="t-xs t-mono t-muted t-start" x="70" y="80">-2147483648 (int.MinValue)</text>
      <text class="t-xs t-mono t-muted" x="360" y="80">0</text>
      <text class="t-xs t-mono t-muted t-end" x="644" y="80">2147483643</text>

      <path class="l-danger" d="M56 68 C 30 110, 40 128, 90 128 H620 C 668 128, 676 100, 656 70" marker-end="url(#c404a-ahd)" />
      <text class="t-xs t-danger" x="360" y="146">a - 5: sol uçtan taşar, sağ uçtan geri girer</text>

      <rect class="n-danger" x="40" y="170" width="310" height="62" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="195" y="190">(a, b) =&gt; a - b</text>
      <text class="t-xs t-on-danger" x="195" y="212">2147483643 &gt; 0: a, 5'ten sonra gelir</text>

      <rect class="n-tip" x="370" y="170" width="310" height="62" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="525" y="190">a.CompareTo(b)</text>
      <text class="t-xs t-on-tip" x="525" y="212">-1 &lt; 0: a, 5'ten önce gelir</text>
    </svg>
  </DiagramFrame>
</template>
