<template>
  <DiagramFrame caption="BFS ile DFS arasındaki tek fark sınırın türüdür. Kuyrukta yeni gelen sona eklenir ve sıradaki eleman baştan alınır (FIFO). Yığında ise ekleme ve çıkarma aynı uçtan, tepeden yapılır: son eklenen ilk çıkar (LIFO). Python'da kuyruk için deque, yığın için sıradan bir liste kullanılır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="yze5-title yze5-desc">
      <title id="yze5-title">Kuyruk ve yığın karşılaştırması</title>
      <desc id="yze5-desc">Solda yatay bir kuyruk: Manisa, Balıkesir, Uşak. Sağ uçtan append ile eleman girer, sol uçtan popleft ile çıkar. Sağda dikey bir yığın: altta Balıkesir, ortada Afyon, tepede Kütahya. Append ve pop işlemlerinin ikisi de tepeden yapılır.</desc>
      <defs>
        <marker id="yze5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yze5-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-lg" x="180" y="30">Kuyruk (FIFO): BFS</text>
      <text class="t-xs t-muted" x="100" y="76">baş</text>
      <text class="t-xs t-muted" x="260" y="76">son</text>
      <rect class="n-accent" x="60" y="90" width="80" height="40" rx="4" />
      <text class="t-sm t-b t-on-accent" x="100" y="110">Manisa</text>
      <rect class="n" x="140" y="90" width="80" height="40" rx="4" />
      <text class="t-sm t-b" x="180" y="110">Balıkesir</text>
      <rect class="n" x="220" y="90" width="80" height="40" rx="4" />
      <text class="t-sm t-b" x="260" y="110">Uşak</text>
      <path class="l-accent" d="M58 110 H18" marker-end="url(#yze5-ah-accent)" />
      <path class="l" d="M346 110 H304" marker-end="url(#yze5-ah)" />
      <text class="t-xs t-mono t-accent" x="40" y="150">popleft()</text>
      <text class="t-xs t-mono" x="322" y="150">append()</text>
      <text class="t-xs t-muted" x="180" y="196">Yeni gelen sona eklenir, sıradaki baştan alınır.</text>
      <text class="t-xs t-muted" x="180" y="216">En eski düğüm önce açılır: katman katman ilerleme.</text>

      <path class="l l-thin l-dash" d="M360 16 V276" />

      <text class="t-lg" x="540" y="30">Yığın (LIFO): DFS</text>
      <path class="l" d="M476 110 V234 H604 V110" />
      <rect class="n" x="480" y="196" width="120" height="34" rx="4" />
      <text class="t-sm t-b" x="540" y="213">Balıkesir</text>
      <rect class="n" x="480" y="162" width="120" height="34" rx="4" />
      <text class="t-sm t-b" x="540" y="179">Afyon</text>
      <rect class="n-accent" x="480" y="128" width="120" height="34" rx="4" />
      <text class="t-sm t-b t-on-accent" x="540" y="145">Kütahya</text>
      <text class="t-xs t-muted t-end" x="466" y="145">tepe</text>
      <text class="t-xs t-muted t-end" x="466" y="213">dip</text>
      <path class="l" d="M515 54 V122" marker-end="url(#yze5-ah)" />
      <path class="l-accent" d="M565 124 V56" marker-end="url(#yze5-ah-accent)" />
      <text class="t-xs t-mono t-end" x="507" y="80">append()</text>
      <text class="t-xs t-mono t-accent t-start" x="573" y="80">pop()</text>
      <text class="t-xs t-muted" x="540" y="262">Son eklenen ilk çıkar: tek dal sonuna kadar izlenir.</text>
    </svg>
  </DiagramFrame>
</template>
