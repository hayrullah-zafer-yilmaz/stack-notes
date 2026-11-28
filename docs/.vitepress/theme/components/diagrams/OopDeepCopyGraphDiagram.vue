<template>
  <DiagramFrame caption="Microsoft'un MemberwiseClone belgesindeki örnek: X nesnesi A ve B'yi, B de C'yi gösteriyor. Sığ kopya X2 yeni bir nesnedir ama A ve B'yi asılla paylaşır. Derin kopya X'ten ulaşılabilen bütün nesneleri kopyalar: X2, A2 ve B2'yi, B2 de C2'yi gösterir; asılla hiçbir nesne paylaşılmaz.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="c407a-title c407a-desc">
      <title id="c407a-title">Sığ kopya ve derin kopya: nesne çizgesi</title>
      <desc id="c407a-desc">Sol panelde X ve onun sığ kopyası X2 aynı A ve B nesnelerini gösteriyor, B de C'yi gösteriyor. Sağ panelde asıl çizge X, A, B, C ile kopya çizge X2, A2, B2, C2 birbirinden tamamen ayrı.</desc>
      <defs>
        <marker id="c407a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c407a-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c407a-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="10" width="330" height="260" rx="10" />
      <rect class="n-ghost" x="370" y="10" width="330" height="260" rx="10" />
      <text class="t-sm t-b t-warn" x="185" y="34">Sığ kopya</text>
      <text class="t-sm t-b t-tip" x="535" y="34">Derin kopya</text>

      <rect class="n-strong" x="40" y="64" width="60" height="32" rx="6" />
      <text class="t-xs t-b" x="70" y="84">X</text>
      <rect class="n-tip" x="40" y="184" width="60" height="32" rx="6" />
      <text class="t-xs t-b t-on-tip" x="70" y="204">X2</text>
      <rect class="n-warn" x="170" y="64" width="60" height="32" rx="6" />
      <text class="t-xs t-b t-on-warn" x="200" y="84">A</text>
      <rect class="n-warn" x="170" y="144" width="60" height="32" rx="6" />
      <text class="t-xs t-b t-on-warn" x="200" y="164">B</text>
      <rect class="n" x="270" y="144" width="60" height="32" rx="6" />
      <text class="t-xs t-b" x="300" y="164">C</text>

      <path class="l" d="M100 78 H166" marker-end="url(#c407a-ah)" />
      <path class="l" d="M100 88 L166 152" marker-end="url(#c407a-ah)" />
      <path class="l-warn" d="M100 192 L166 92" marker-end="url(#c407a-ahw)" />
      <path class="l-warn" d="M100 202 L166 168" marker-end="url(#c407a-ahw)" />
      <path class="l" d="M230 160 H266" marker-end="url(#c407a-ah)" />
      <text class="t-xs t-warn" x="185" y="250">A ve B iki çizgede ortak</text>

      <rect class="n-strong" x="390" y="56" width="56" height="30" rx="6" />
      <text class="t-xs t-b" x="418" y="75">X</text>
      <rect class="n" x="490" y="56" width="56" height="30" rx="6" />
      <text class="t-xs t-b" x="518" y="75">A</text>
      <rect class="n" x="490" y="100" width="56" height="30" rx="6" />
      <text class="t-xs t-b" x="518" y="119">B</text>
      <rect class="n" x="590" y="100" width="56" height="30" rx="6" />
      <text class="t-xs t-b" x="618" y="119">C</text>
      <path class="l" d="M446 71 H486" marker-end="url(#c407a-ah)" />
      <path class="l" d="M446 78 L486 110" marker-end="url(#c407a-ah)" />
      <path class="l" d="M546 115 H586" marker-end="url(#c407a-ah)" />

      <rect class="n-tip" x="390" y="160" width="56" height="30" rx="6" />
      <text class="t-xs t-b t-on-tip" x="418" y="179">X2</text>
      <rect class="n-tip" x="490" y="160" width="56" height="30" rx="6" />
      <text class="t-xs t-b t-on-tip" x="518" y="179">A2</text>
      <rect class="n-tip" x="490" y="204" width="56" height="30" rx="6" />
      <text class="t-xs t-b t-on-tip" x="518" y="223">B2</text>
      <rect class="n-tip" x="590" y="204" width="56" height="30" rx="6" />
      <text class="t-xs t-b t-on-tip" x="618" y="223">C2</text>
      <path class="l-tip" d="M446 175 H486" marker-end="url(#c407a-aht)" />
      <path class="l-tip" d="M446 182 L486 214" marker-end="url(#c407a-aht)" />
      <path class="l-tip" d="M546 219 H586" marker-end="url(#c407a-aht)" />
      <text class="t-xs t-tip" x="535" y="256">iki ayrı çizge, ortak nesne yok</text>
    </svg>
  </DiagramFrame>
</template>
