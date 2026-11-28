<template>
  <DiagramFrame caption="Atamadan sonra bellekte ne var? class için s2 = s1 yeni nesne üretmez; iki değişken aynı nesneyi gösterir ve biri değişince öteki de değişir. struct için atama değerin tamamını kopyalar; iki ayrı değer olur. record için with ifadesi yeni bir nesne üretir, eskisine dokunmaz. Alttaki satır eşitliği gösterir: class kimliğe, struct ve record değerlere bakar.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="opc8-title opc8-desc">
      <title id="opc8-title">class, struct ve record için atama ve eşitlik</title>
      <desc id="opc8-desc">Üç sütun. class sütununda s1 ve s2 değişkenleri aynı NoktaSinif nesnesine ok gösterir, nesnede X = 99. struct sütununda y1 ve y2 iki ayrı değer kutusudur: X = 1 ve X = 99. record sütununda k1 bir NoktaKayit nesnesini (X = 1), k2 with ile üretilmiş başka bir NoktaKayit nesnesini (X = 99) gösterir. Altta eşitlik sonuçları: class False, struct True, record True.</desc>
      <defs>
        <marker id="opc8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opc8-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b t-mono" x="130" y="22">class</text>
      <text class="t-b t-mono" x="360" y="22">struct</text>
      <text class="t-b t-mono" x="590" y="22">record</text>

      <rect class="n" x="30" y="52" width="56" height="32" rx="6" />
      <text class="t-sm t-mono" x="58" y="68">s1</text>
      <rect class="n" x="30" y="124" width="56" height="32" rx="6" />
      <text class="t-sm t-mono" x="58" y="140">s2</text>
      <path class="l" d="M86 68 H104 V96 H118" marker-end="url(#opc8-ah)" />
      <path class="l" d="M86 140 H104 V114 H118" marker-end="url(#opc8-ah)" />
      <rect class="n-accent" x="122" y="78" width="110" height="54" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="177" y="94">NoktaSinif</text>
      <text class="t-sm t-on-accent" x="177" y="114">X = 99, Y = 2</text>
      <text class="t-xs t-muted" x="130" y="186">s2 = s1: aynı nesneye</text>
      <text class="t-xs t-muted" x="130" y="202">ikinci bir ad</text>

      <path class="l-thin l-dash" d="M248 34 V288" />

      <text class="t-sm t-mono" x="280" y="68">y1</text>
      <rect class="n-info" x="300" y="52" width="140" height="32" rx="6" />
      <text class="t-sm t-on-info" x="370" y="68">X = 1, Y = 2</text>
      <text class="t-sm t-mono" x="280" y="140">y2</text>
      <rect class="n-info" x="300" y="124" width="140" height="32" rx="6" />
      <text class="t-sm t-on-info" x="370" y="140">X = 99, Y = 2</text>
      <text class="t-xs t-muted" x="360" y="186">y2 = y1: değerin</text>
      <text class="t-xs t-muted" x="360" y="202">tamamı kopyalandı</text>

      <path class="l-thin l-dash" d="M472 34 V288" />

      <rect class="n" x="486" y="52" width="48" height="32" rx="6" />
      <text class="t-sm t-mono" x="510" y="68">k1</text>
      <rect class="n" x="486" y="124" width="48" height="32" rx="6" />
      <text class="t-sm t-mono" x="510" y="140">k2</text>
      <path class="l" d="M534 68 H560" marker-end="url(#opc8-ah)" />
      <path class="l" d="M534 140 H560" marker-end="url(#opc8-ah)" />
      <rect class="n-tip" x="564" y="44" width="136" height="48" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="632" y="58">NoktaKayit</text>
      <text class="t-sm t-on-tip" x="632" y="78">X = 1, Y = 2</text>
      <rect class="n-tip" x="564" y="116" width="136" height="48" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="632" y="130">NoktaKayit</text>
      <text class="t-sm t-on-tip" x="632" y="150">X = 99, Y = 2</text>
      <path class="l-tip l-dash" d="M632 92 V112" marker-end="url(#opc8-aht)" />
      <text class="t-xs t-tip t-start" x="640" y="103">with</text>
      <text class="t-xs t-muted" x="590" y="186">with: yeni nesne,</text>
      <text class="t-xs t-muted" x="590" y="202">eskisi değişmez</text>

      <rect class="n-warn" x="30" y="228" width="202" height="50" rx="6" />
      <text class="t-xs t-mono t-on-warn" x="131" y="244">iki ayrı new(1, 2) ==</text>
      <text class="t-sm t-b t-on-warn" x="131" y="264">False: kimliğe bakar</text>

      <rect class="n-tip" x="258" y="228" width="204" height="50" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="360" y="244">iki ayrı new(1, 2) Equals</text>
      <text class="t-sm t-b t-on-tip" x="360" y="264">True: değere bakar</text>

      <rect class="n-tip" x="486" y="228" width="214" height="50" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="593" y="244">iki ayrı new(1, 2) ==</text>
      <text class="t-sm t-b t-on-tip" x="593" y="264">True: değere bakar</text>
    </svg>
  </DiagramFrame>
</template>
