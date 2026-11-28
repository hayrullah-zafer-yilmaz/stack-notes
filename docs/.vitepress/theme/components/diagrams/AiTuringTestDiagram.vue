<template>
  <DiagramFrame caption="Turing'in 1950'de önerdiği taklit oyunu. Sorgucu, öteki iki katılımcıyı göremez ve sesini duyamaz; onlarla yalnızca yazılı mesajlarla konuşur. Biri insan, biri makinedir. Sorgucu hangisinin makine olduğunu bulmaya, makine de sorgucuyu yanıltmaya çalışır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="yza11-title yza11-desc">
      <title id="yza11-title">Turing testi: taklit oyunu</title>
      <desc id="yza11-desc">Solda sorgucu C kutusu. Sağda ayrı bir odada X ve Y kutuları; her biri makine ya da insan olabilir. C, X ve Y ile yalnızca yazılı bir kanal üzerinden konuşur. Altta görevler: C makineyi bulmaya çalışır, makine C'yi yanıltmaya çalışır.</desc>
      <defs>
        <marker id="yza11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="30" y="80" width="190" height="110" rx="8" />
      <text class="t-b t-on-accent" x="125" y="112">Sorgucu (C)</text>
      <text class="t-sm t-on-accent" x="125" y="140">yalnızca yazıyla</text>
      <text class="t-sm t-on-accent" x="125" y="158">soru sorar</text>

      <rect class="n-ghost" x="380" y="20" width="320" height="214" rx="10" />
      <text class="t-xs t-muted" x="540" y="224">ayrı oda</text>

      <rect class="n" x="410" y="40" width="260" height="76" rx="8" />
      <text class="t-b" x="540" y="68">X</text>
      <text class="t-sm t-muted" x="540" y="92">makine mi, insan mı?</text>

      <rect class="n" x="410" y="134" width="260" height="76" rx="8" />
      <text class="t-b" x="540" y="162">Y</text>
      <text class="t-sm t-muted" x="540" y="186">makine mi, insan mı?</text>

      <path class="l" d="M220 115 H300 V78 H406" marker-start="url(#yza11-ah)" marker-end="url(#yza11-ah)" />
      <path class="l" d="M220 155 H300 V172 H406" marker-start="url(#yza11-ah)" marker-end="url(#yza11-ah)" />
      <text class="t-xs t-muted" x="300" y="135">yazılı kanal</text>

      <text class="t-sm" x="360" y="256">C'nin görevi: hangisinin makine olduğunu bulmak.</text>
      <text class="t-sm" x="360" y="276">Makinenin görevi: C'yi kendisinin insan olduğuna inandırmak.</text>
    </svg>
  </DiagramFrame>
</template>
