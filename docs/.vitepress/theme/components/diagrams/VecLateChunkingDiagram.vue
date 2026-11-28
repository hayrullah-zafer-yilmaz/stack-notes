<template>
  <DiagramFrame caption="Olağan parçalamada her parça modelden ayrı geçer; ikinci ve üçüncü cümledeki “its” ve “the city” ifadeleri Berlin'den söz edildiğini bilmez. Geç parçalamada metnin tamamı bir kez modelden geçer, her token bütün metni görür; parça sınırları ancak sonra, ortalama alınırken uygulanır. Makalede ikinci cümlenin “Berlin” sorgusuna benzerliği 0,7084'ten 0,8249'a çıktı.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vca24-title vca24-desc">
      <title id="vca24-title">Olağan parçalama ve geç parçalama</title>
      <desc id="vca24-desc">Üst yarıda olağan parçalama: üç cümle parçası ayrı ayrı üç model kutusundan geçer ve her biri kendi ortalamasıyla bir vektör olur; ikinci parçanın Berlin benzerliği 0,7084. Alt yarıda geç parçalama: üç parça birleşik olarak tek bir uzun model kutusundan geçer; çıkan token vektörleri parça sınırlarına göre üç gruba ayrılıp her grubun ortalaması alınır; ikinci parçanın benzerliği 0,8249.</desc>
      <defs>
        <marker id="vca24-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="22">Olağan parçalama: önce böl, sonra kodla</text>
      <rect class="n" x="20" y="34" width="210" height="30" rx="4" />
      <text class="t-xs" x="125" y="49">Berlin is the capital …</text>
      <rect class="n-warn" x="255" y="34" width="210" height="30" rx="4" />
      <text class="t-xs t-on-warn" x="360" y="49">Its more than 3.85 million …</text>
      <rect class="n" x="490" y="34" width="210" height="30" rx="4" />
      <text class="t-xs" x="595" y="49">The city is also …</text>
      <path class="l" d="M125 64 V76" marker-end="url(#vca24-ah)" />
      <path class="l" d="M360 64 V76" marker-end="url(#vca24-ah)" />
      <path class="l" d="M595 64 V76" marker-end="url(#vca24-ah)" />
      <rect class="n-strong" x="45" y="80" width="160" height="30" rx="4" />
      <text class="t-xs t-b" x="125" y="95">model + ortalama</text>
      <rect class="n-strong" x="280" y="80" width="160" height="30" rx="4" />
      <text class="t-xs t-b" x="360" y="95">model + ortalama</text>
      <rect class="n-strong" x="515" y="80" width="160" height="30" rx="4" />
      <text class="t-xs t-b" x="595" y="95">model + ortalama</text>
      <text class="t-xs t-warn" x="360" y="126">"Its" kimden söz ediyor? bilinmiyor · Berlin benzerliği 0,7084</text>

      <path class="l l-thin l-dash" d="M20 146 H700" />

      <text class="t-sm t-b t-start" x="20" y="170">Geç parçalama: önce kodla, sonra böl</text>
      <rect class="n" x="20" y="182" width="680" height="30" rx="4" />
      <text class="t-xs" x="360" y="197">Berlin is the capital … Its more than 3.85 million … The city is also …</text>
      <path class="l" d="M360 212 V224" marker-end="url(#vca24-ah)" />
      <rect class="n-accent" x="20" y="228" width="680" height="28" rx="4" />
      <text class="t-xs t-b t-on-accent" x="360" y="242">model bir kez: her token bütün metni görür</text>
      <path class="l l-thin" d="M253 256 V266" />
      <path class="l l-thin" d="M487 256 V266" />
      <rect class="n" x="20" y="266" width="230" height="26" rx="4" />
      <text class="t-xs" x="135" y="279">ortalama</text>
      <rect class="n-tip" x="255" y="266" width="230" height="26" rx="4" />
      <text class="t-xs t-on-tip" x="370" y="279">ortalama · Berlin benzerliği 0,8249</text>
      <rect class="n" x="490" y="266" width="210" height="26" rx="4" />
      <text class="t-xs" x="595" y="279">ortalama</text>
    </svg>
  </DiagramFrame>
</template>
