<template>
  <DiagramFrame caption="Örtüşmeli bir indeksten getirilen üç parça, sözcük aralıklarına göre çizildi. 5 ve 6 numaralı parçalar 55 ile 66. sözcükler arasını paylaşıyor; 3 ve 5 numaralı parçalar 47. sözcükte birbirine değiyor. Parçalar ayrı ayrı bağlama konursa ortak metin iki kez girer (toplam 350 karakter). Aralıklar birleştirilince tek bir kesintisiz pasaj kalır (292 karakter). Sayılar sayfadaki örnekten gelir.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="r05f-title r05f-desc">
      <title id="r05f-title">Örtüşen parçaları birleştirmek</title>
      <desc id="r05f-desc">Yatay bir sözcük ekseni üzerinde üç parça: 3 numaralı parça 31 ile 47, 5 numaralı parça 47 ile 66, 6 numaralı parça 55 ile 73. sözcükler arasında. 5 ile 6 arasındaki ortak bölge kesikli bir kutuyla işaretli. Aşağı inen bir ok, 31 ile 73. sözcükler arasındaki tek birleşik pasaja gidiyor.</desc>
      <defs>
        <marker id="r05f-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="74" y="20">Getirilen ilk 3 parça (ayrı ayrı 350 karakter)</text>

      <rect class="n-info" x="74" y="34" width="224" height="26" rx="4" />
      <text class="t-xs t-on-info" x="186" y="47">parça 3: 31–47</text>

      <rect class="n-info" x="298" y="70" width="266" height="26" rx="4" />
      <text class="t-xs t-on-info" x="354" y="83">parça 5: 47–66</text>

      <rect class="n-info" x="410" y="106" width="252" height="26" rx="4" />
      <text class="t-xs t-on-info" x="610" y="119">parça 6: 55–73</text>

      <rect class="n-ghost" x="410" y="64" width="154" height="74" rx="4" />
      <text class="t-xs t-b t-warn t-start" x="572" y="83">ortak: 55–66</text>

      <path class="l-axis" d="M60 152 H680" />
      <text class="t-xs t-muted" x="74" y="164">31</text>
      <text class="t-xs t-muted" x="298" y="164">47</text>
      <text class="t-xs t-muted" x="410" y="164">55</text>
      <text class="t-xs t-muted" x="564" y="164">66</text>
      <text class="t-xs t-muted" x="662" y="164">73</text>
      <text class="t-xs t-muted t-start" x="20" y="164">sözcük</text>

      <path class="l" d="M368 172 V186" marker-end="url(#r05f-ah)" />

      <rect class="n-tip" x="74" y="192" width="588" height="30" rx="4" />
      <text class="t-sm t-b t-on-tip" x="368" y="207">birleşik pasaj: 31–73. sözcük, 292 karakter</text>
    </svg>
  </DiagramFrame>
</template>
