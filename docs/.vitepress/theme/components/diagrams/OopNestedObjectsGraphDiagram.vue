<template>
  <DiagramFrame caption="Sipariş örneğinin bellekteki nesne çizgesi. siparis değişkeni köktür ve Siparis nesnesini gösterir. Siparis'in Musteri özelliği bir Musteri nesnesini, onun Adres özelliği de bir Adres nesnesini gösterir. Kalemler özelliği bir listeyi, listenin elemanları da iki Kalem nesnesini gösterir. Her kutu ayrı bir nesne, her ok bir referanstır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c413a-title c413a-desc">
      <title id="c413a-title">İç içe nesnelerden oluşan bir nesne çizgesi</title>
      <desc id="c413a-desc">Solda siparis değişkeni var. Ondan çıkan ok Siparis nesnesine gidiyor. Siparis nesnesinin Musteri alanından çıkan ok Musteri nesnesine, Musteri'nin Adres alanından çıkan ok Adres nesnesine gidiyor. Siparis'in Kalemler alanından çıkan ok bir List nesnesine, listenin iki elemanından çıkan oklar iki ayrı Kalem nesnesine gidiyor.</desc>
      <defs>
        <marker id="c413a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="70" y="100">kök</text>
      <rect class="n" x="20" y="110" width="100" height="36" rx="6" />
      <text class="t-xs t-mono" x="70" y="128">siparis</text>
      <path class="l-accent" d="M120 128 H158" marker-end="url(#c413a-ah)" />

      <rect class="n-strong" x="160" y="60" width="180" height="120" rx="8" />
      <text class="t-sm t-b" x="250" y="80">Siparis</text>
      <path class="l l-thin" d="M172 94 H328" />
      <text class="t-xs t-start" x="176" y="114">No = S-1001</text>
      <text class="t-xs t-mono t-start" x="176" y="138">Musteri</text>
      <circle class="dot-accent" cx="325" cy="138" r="4" />
      <text class="t-xs t-mono t-start" x="176" y="162">Kalemler</text>
      <circle class="dot-accent" cx="325" cy="162" r="4" />

      <rect class="n-strong" x="390" y="20" width="150" height="100" rx="8" />
      <text class="t-sm t-b" x="465" y="40">Musteri</text>
      <path class="l l-thin" d="M402 52 H528" />
      <text class="t-xs t-start" x="406" y="74">Ad = Ayşe</text>
      <text class="t-xs t-mono t-start" x="406" y="98">Adres</text>
      <circle class="dot-accent" cx="525" cy="98" r="4" />

      <rect class="n-strong" x="580" y="20" width="125" height="100" rx="8" />
      <text class="t-sm t-b" x="642" y="40">Adres</text>
      <path class="l l-thin" d="M592 52 H693" />
      <text class="t-xs t-start" x="594" y="74">Sehir = İzmir</text>
      <text class="t-xs t-start" x="594" y="98">PostaKodu = 35210</text>

      <rect class="n-strong" x="390" y="170" width="150" height="86" rx="8" />
      <text class="t-sm t-b" x="465" y="190">List&lt;Kalem&gt;</text>
      <path class="l l-thin" d="M402 202 H528" />
      <text class="t-xs t-mono t-start" x="406" y="222">[0]</text>
      <circle class="dot-accent" cx="525" cy="222" r="4" />
      <text class="t-xs t-mono t-start" x="406" y="244">[1]</text>
      <circle class="dot-accent" cx="525" cy="244" r="4" />

      <rect class="n-strong" x="580" y="150" width="125" height="44" rx="8" />
      <text class="t-xs t-b" x="642" y="166">Kalem</text>
      <text class="t-xs" x="642" y="182">Defter, 2</text>
      <rect class="n-strong" x="580" y="210" width="125" height="44" rx="8" />
      <text class="t-xs t-b" x="642" y="226">Kalem</text>
      <text class="t-xs" x="642" y="242">Kalem, 5</text>

      <path class="l-accent" d="M325 138 C360 138 360 70 388 70" marker-end="url(#c413a-ah)" />
      <path class="l-accent" d="M325 162 C360 162 360 213 388 213" marker-end="url(#c413a-ah)" />
      <path class="l-accent" d="M525 98 C552 98 552 70 578 70" marker-end="url(#c413a-ah)" />
      <path class="l-accent" d="M525 222 C552 222 552 172 578 172" marker-end="url(#c413a-ah)" />
      <path class="l-accent" d="M525 244 C552 244 552 232 578 232" marker-end="url(#c413a-ah)" />

      <text class="t-xs t-muted" x="360" y="284">Her kutu ayrı bir nesne, her ok bir referans: kökten başlayan bu yapıya nesne çizgesi denir.</text>
    </svg>
  </DiagramFrame>
</template>
