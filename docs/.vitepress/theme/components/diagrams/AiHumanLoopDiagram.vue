<template>
  <DiagramFrame caption="İnsanın döngüdeki üç olası yeri. Döngünün içinde: sistem yalnızca önerir, insan onaylamadan hiçbir eylem gerçekleşmez. Döngünün üstünde: sistem kendisi eyler, insan izler ve gerektiğinde durdurur. Döngünün dışında: sistem insana hiç danışmadan eyler.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="yzg5-title yzg5-desc">
      <title id="yzg5-title">İnsan döngünün içinde, üstünde ve dışında</title>
      <desc id="yzg5-desc">Üç satır vardır. İlk satırda sistem önerir, insan onaylar, sonra eylem gerçekleşir. İkinci satırda sistem seçer ve eylem doğrudan gerçekleşir; üstte duran insan kutusundan aşağıya kesikli bir durdurma oku iner. Üçüncü satırda sistem seçer ve eylem gerçekleşir, araya insan girmez.</desc>
      <defs>
        <marker id="yzg5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzg5-ah-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="20" width="170" height="90" rx="6" />
      <text class="t-b" x="105" y="44">Döngünün içinde</text>
      <text class="t-xs t-muted" x="105" y="64">(human-in-the-loop)</text>
      <text class="t-xs t-muted" x="105" y="86">ör. kredi onayı</text>

      <rect class="n-accent" x="200" y="43" width="130" height="44" rx="6" />
      <text class="t-b t-on-accent" x="265" y="65">Sistem önerir</text>
      <path class="l" d="M330 65 H366" marker-end="url(#yzg5-ah)" />
      <rect class="n-warn" x="370" y="43" width="130" height="44" rx="6" />
      <text class="t-b t-on-warn" x="435" y="65">İnsan onaylar</text>
      <path class="l" d="M500 65 H536" marker-end="url(#yzg5-ah)" />
      <rect class="n-tip" x="540" y="43" width="150" height="44" rx="6" />
      <text class="t-b t-on-tip" x="615" y="65">Eylem</text>

      <rect class="n-strong" x="20" y="124" width="170" height="100" rx="6" />
      <text class="t-b" x="105" y="150">Döngünün üstünde</text>
      <text class="t-xs t-muted" x="105" y="170">(human-on-the-loop)</text>
      <text class="t-xs t-muted" x="105" y="192">ör. otopilot izleme</text>

      <rect class="n-warn" x="370" y="124" width="130" height="32" rx="6" />
      <text class="t-b t-on-warn" x="435" y="140">İnsan izler</text>
      <path class="l-warn l-dash" d="M435 156 V194" marker-end="url(#yzg5-ah-warn)" />
      <text class="t-xs t-warn t-start" x="510" y="140">gerekirse durdurur</text>

      <rect class="n-accent" x="200" y="180" width="130" height="40" rx="6" />
      <text class="t-b t-on-accent" x="265" y="200">Sistem seçer</text>
      <path class="l" d="M330 200 H536" marker-end="url(#yzg5-ah)" />
      <rect class="n-tip" x="540" y="180" width="150" height="40" rx="6" />
      <text class="t-b t-on-tip" x="615" y="200">Eylem</text>

      <rect class="n-strong" x="20" y="238" width="170" height="80" rx="6" />
      <text class="t-b" x="105" y="258">Döngünün dışında</text>
      <text class="t-xs t-muted" x="105" y="278">(human-out-of-the-loop)</text>
      <text class="t-xs t-muted" x="105" y="298">ör. spam filtresi</text>

      <rect class="n-accent" x="200" y="258" width="130" height="40" rx="6" />
      <text class="t-b t-on-accent" x="265" y="278">Sistem seçer</text>
      <path class="l" d="M330 278 H536" marker-end="url(#yzg5-ah)" />
      <text class="t-xs t-muted" x="435" y="266">insan araya girmez</text>
      <rect class="n-tip" x="540" y="258" width="150" height="40" rx="6" />
      <text class="t-b t-on-tip" x="615" y="278">Eylem</text>
    </svg>
  </DiagramFrame>
</template>
