<template>
  <DiagramFrame caption="İki kareli elektrikli süpürge dünyası. Üstte başlangıç: robot A karesinde, iki kare de kirli. Altta basit refleks ajanın ilk altı adımı: her küçük resim adımdan önceki durumu, altındaki yazı da seçilen eylemi gösterir. İki kare temizlendikten sonra ajan, yapacak işi kalmadığı halde iki kare arasında gidip gelmeyi sürdürür.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="yzh7-title yzh7-desc">
      <title id="yzh7-title">İki kareli süpürge dünyası ve basit refleks ajanın ilk altı adımı</title>
      <desc id="yzh7-desc">Üstte A ve B adlı iki büyük kare vardır; ikisi de kirli renktedir ve robot A karesindedir. Sağda renklerin anlamını veren bir açıklama bulunur. Altta altı küçük kare çifti, robotun her adımda nerede olduğunu ve karelerin kirli ya da temiz olduğunu gösterir. Eylemler sırasıyla Em, Sağ, Em, Sol, Sağ ve Sol'dur.</desc>

      <rect class="n-warn" x="150" y="30" width="160" height="120" rx="6" />
      <text class="t-b t-on-warn" x="230" y="50">A</text>
      <rect class="n-warn" x="320" y="30" width="160" height="120" rx="6" />
      <text class="t-b t-on-warn" x="400" y="50">B</text>
      <circle class="dot-accent" cx="230" cy="100" r="18" />
      <text class="t-xs t-muted" x="230" y="166">robot burada</text>

      <rect class="n-warn" x="540" y="40" width="20" height="16" rx="3" />
      <text class="t-xs t-start" x="570" y="48">kirli kare</text>
      <rect class="n-plain" x="540" y="68" width="20" height="16" rx="3" />
      <text class="t-xs t-start" x="570" y="76">temiz kare</text>
      <circle class="dot-accent" cx="550" cy="104" r="7" />
      <text class="t-xs t-start" x="570" y="104">robot</text>

      <text class="t-b" x="360" y="204">Basit refleks ajanın ilk 6 adımı</text>
      <rect class="n-warn" x="20" y="226" width="48" height="44" rx="4" />
      <rect class="n-warn" x="70" y="226" width="48" height="44" rx="4" />
      <circle class="dot-accent" cx="44" cy="248" r="8" />
      <text class="t-xs" x="69" y="286">1 · Em</text>
      <rect class="n-plain" x="136" y="226" width="48" height="44" rx="4" />
      <rect class="n-warn" x="186" y="226" width="48" height="44" rx="4" />
      <circle class="dot-accent" cx="160" cy="248" r="8" />
      <text class="t-xs" x="185" y="286">2 · Sağ</text>
      <rect class="n-plain" x="252" y="226" width="48" height="44" rx="4" />
      <rect class="n-warn" x="302" y="226" width="48" height="44" rx="4" />
      <circle class="dot-accent" cx="326" cy="248" r="8" />
      <text class="t-xs" x="301" y="286">3 · Em</text>
      <rect class="n-plain" x="368" y="226" width="48" height="44" rx="4" />
      <rect class="n-plain" x="418" y="226" width="48" height="44" rx="4" />
      <circle class="dot-accent" cx="442" cy="248" r="8" />
      <text class="t-xs" x="417" y="286">4 · Sol</text>
      <rect class="n-plain" x="484" y="226" width="48" height="44" rx="4" />
      <rect class="n-plain" x="534" y="226" width="48" height="44" rx="4" />
      <circle class="dot-accent" cx="508" cy="248" r="8" />
      <text class="t-xs" x="533" y="286">5 · Sağ</text>
      <rect class="n-plain" x="600" y="226" width="48" height="44" rx="4" />
      <rect class="n-plain" x="650" y="226" width="48" height="44" rx="4" />
      <circle class="dot-accent" cx="674" cy="248" r="8" />
      <text class="t-xs" x="649" y="286">6 · Sol</text>
    </svg>
  </DiagramFrame>
</template>
