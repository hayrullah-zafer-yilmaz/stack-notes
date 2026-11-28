<template>
  <DiagramFrame caption="Ev genişletildikten sonra sınırda aynı üç yol vardır: Fırın, Çarşı ve Park, bu sırayla eklendi. Kuyruk en eski yolu (Fırın), yığın en yeni yolu (Park), öncelik kuyruğu en ucuz yolu (Park, 2 dakika) çıkarır. Sınırın türü, hangi arama algoritmasının çalıştığını belirler.">
    <svg viewBox="0 0 720 262" role="img" aria-labelledby="yzd13-title yzd13-desc">
      <title id="yzd13-title">Üç sınır türü ve ortaya çıkan algoritmalar</title>
      <desc id="yzd13-desc">Üç sütun. Kuyrukta Fırın, Çarşı, Park yan yana durur ve öndeki Fırın çıkar; bu genişlik öncelikli aramadır. Yığında Park en üstte durur ve çıkar; bu derinlik öncelikli aramadır. Öncelik kuyruğunda Park 2, Fırın 4, Çarşı 7 sıralanır ve en ucuz Park çıkar; bu maliyet öncelikli arama ve A* aramasıdır.</desc>

      <text class="t-b" x="124" y="24">Kuyruk (FIFO)</text>
      <text class="t-xs t-muted" x="124" y="44">ilk giren ilk çıkar</text>
      <rect class="n-accent" x="31" y="80" width="62" height="34" rx="5" />
      <text class="t-xs t-on-accent" x="62" y="97">Fırın</text>
      <rect class="n" x="93" y="80" width="62" height="34" rx="5" />
      <text class="t-xs" x="124" y="97">Çarşı</text>
      <rect class="n" x="155" y="80" width="62" height="34" rx="5" />
      <text class="t-xs" x="186" y="97">Park</text>
      <text class="t-xs t-muted" x="62" y="132">ön (çıkar)</text>
      <text class="t-xs t-muted" x="174" y="132">arka (eklenir)</text>
      <text class="t-sm" x="124" y="180">çıkan: Fırın (en eski)</text>
      <rect class="n-accent" x="22" y="200" width="204" height="48" rx="6" />
      <text class="t-b t-on-accent" x="124" y="216">Genişlik öncelikli</text>
      <text class="t-xs t-on-accent" x="124" y="235">BFS · 3.23</text>

      <text class="t-b" x="360" y="24">Yığın (LIFO)</text>
      <text class="t-xs t-muted" x="360" y="44">son giren ilk çıkar</text>
      <rect class="n-info" x="315" y="66" width="90" height="28" rx="5" />
      <text class="t-xs t-on-info" x="360" y="80">Park</text>
      <rect class="n" x="315" y="96" width="90" height="28" rx="5" />
      <text class="t-xs" x="360" y="110">Çarşı</text>
      <rect class="n" x="315" y="126" width="90" height="28" rx="5" />
      <text class="t-xs" x="360" y="140">Fırın</text>
      <text class="t-xs t-muted t-start" x="413" y="80">üst</text>
      <text class="t-xs t-muted t-start" x="413" y="140">alt</text>
      <text class="t-sm" x="360" y="180">çıkan: Park (en yeni)</text>
      <rect class="n-info" x="258" y="200" width="204" height="48" rx="6" />
      <text class="t-b t-on-info" x="360" y="216">Derinlik öncelikli</text>
      <text class="t-xs t-on-info" x="360" y="235">DFS · 3.24</text>

      <text class="t-b" x="596" y="24">Öncelik kuyruğu</text>
      <text class="t-xs t-muted" x="596" y="44">en düşük puan çıkar</text>
      <rect class="n-tip" x="551" y="66" width="90" height="28" rx="5" />
      <text class="t-xs t-on-tip" x="596" y="80">Park · 2</text>
      <rect class="n" x="551" y="96" width="90" height="28" rx="5" />
      <text class="t-xs" x="596" y="110">Fırın · 4</text>
      <rect class="n" x="551" y="126" width="90" height="28" rx="5" />
      <text class="t-xs" x="596" y="140">Çarşı · 7</text>
      <text class="t-xs t-muted t-start" x="649" y="80">en ucuz</text>
      <text class="t-sm" x="596" y="180">çıkan: Park (en ucuz)</text>
      <rect class="n-tip" x="494" y="200" width="204" height="48" rx="6" />
      <text class="t-b t-on-tip" x="596" y="216">Maliyet öncelikli, A*</text>
      <text class="t-xs t-on-tip" x="596" y="235">UCS · A* 3.25</text>
    </svg>
  </DiagramFrame>
</template>
