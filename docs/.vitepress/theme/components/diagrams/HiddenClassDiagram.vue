<template>
  <DiagramFrame caption="Gizli sınıf (hidden class) geçişleri: boş bir nesneye her yeni özellik eklendiğinde motor yeni bir şekle (V8'de Map) geçer. Özellikleri aynı sırayla eklenen nesneler aynı şekli paylaşır; sıra farklıysa ayrı bir geçiş zinciri oluşur.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="hc-title hc-desc">
      <title id="hc-title">Gizli sınıf geçiş zinciri</title>
      <desc id="hc-desc">Üstte üç kod adımı: const p = {}, p.x = 1, p.y = 2. Altlarında M0 (özellik yok), M1 (x ofset 0) ve M2 (x ofset 0, y ofset 1) şekilleri ve aralarında +x, +y geçiş okları. En altta: x sonra y eklenen q nesnesi M2'yi paylaşır; y sonra x eklenen r nesnesi farklı bir şekil zinciri oluşturur.</desc>
      <defs>
        <marker id="hc-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="hc-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="20" width="200" height="40" rx="6" />
      <text class="t-sm t-mono" x="120" y="40">const p = {}</text>
      <rect class="n-plain" x="260" y="20" width="200" height="40" rx="6" />
      <text class="t-sm t-mono" x="360" y="40">p.x = 1</text>
      <rect class="n-plain" x="500" y="20" width="200" height="40" rx="6" />
      <text class="t-sm t-mono" x="600" y="40">p.y = 2</text>

      <path class="l l-dash" d="M120 60 V96" marker-end="url(#hc-ah)" />
      <path class="l l-dash" d="M360 60 V96" marker-end="url(#hc-ah)" />
      <path class="l l-dash" d="M600 60 V96" marker-end="url(#hc-ah)" />

      <rect class="n" x="20" y="100" width="200" height="104" rx="6" />
      <text class="t-b" x="120" y="124">Map M0</text>
      <text class="t-sm t-muted" x="120" y="158">özellik yok</text>

      <rect class="n" x="260" y="100" width="200" height="104" rx="6" />
      <text class="t-b" x="360" y="124">Map M1</text>
      <text class="t-sm t-mono" x="360" y="158">x → ofset 0</text>

      <rect class="n-accent" x="500" y="100" width="200" height="104" rx="6" />
      <text class="t-b t-on-accent" x="600" y="124">Map M2</text>
      <text class="t-sm t-mono t-on-accent" x="600" y="152">x → ofset 0</text>
      <text class="t-sm t-mono t-on-accent" x="600" y="174">y → ofset 1</text>

      <path class="l-accent" d="M220 152 H256" marker-end="url(#hc-ah-accent)" />
      <text class="t-sm t-b t-accent" x="238" y="138">+x</text>
      <path class="l-accent" d="M460 152 H496" marker-end="url(#hc-ah-accent)" />
      <text class="t-sm t-b t-accent" x="478" y="138">+y</text>

      <rect class="n-tip" x="20" y="236" width="330" height="54" rx="6" />
      <text class="t-sm t-b t-on-tip" x="185" y="254">q = {}; q.x = 5; q.y = 6</text>
      <text class="t-xs t-on-tip" x="185" y="274">aynı sıra → M0 → M1 → M2 zincirini paylaşır</text>

      <rect class="n-warn" x="370" y="236" width="330" height="54" rx="6" />
      <text class="t-sm t-b t-on-warn" x="535" y="254">r = {}; r.y = 6; r.x = 5</text>
      <text class="t-xs t-on-warn" x="535" y="274">farklı sıra → M0 → M3 (y) → M4 (y, x) yeni zincir</text>
    </svg>
  </DiagramFrame>
</template>
