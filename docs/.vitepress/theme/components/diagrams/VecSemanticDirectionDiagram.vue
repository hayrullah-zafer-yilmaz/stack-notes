<template>
  <DiagramFrame caption="Uzaydaki bir yönün anlamı. Fareden file giden ok, kabaca büyüklük yönünü verir. Bu yön boyunca uzatılan eksene her sözcükten dik inilir; inilen nokta o sözcüğün izdüşümüdür. İzdüşümler eksen üzerinde karınca, fare, kedi, at, fil, balina sırasını verir, oysa yönü tanımlarken yalnızca fare ile fil kullanıldı.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcb9-title vcb9-desc">
      <title id="vcb9-title">Büyüklük yönü ve sözcüklerin izdüşümleri</title>
      <desc id="vcb9-desc">Sol alttan sağ üste uzanan kesikli bir eksen. Eksen üzerindeki fare noktasından fil noktasına vurgulu bir ok çizilmiş ve büyüklük yönü diye adlandırılmış. Karınca, kedi, at ve balina noktalarından eksene ince kesikli dik çizgiler iniyor. Eksen üzerindeki izdüşüm noktaları soldan sağa karınca, fare, kedi, at, fil, balina sırasındadır.</desc>
      <defs>
        <marker id="vcb9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l l-dash" d="M50 230 L690 40" />
      <text class="t-xs t-muted t-end" x="690" y="24">daha büyük →</text>
      <text class="t-xs t-muted t-start" x="20" y="254">← daha küçük</text>
      <path class="l l-thin l-dash" d="M134 268 L117 210" />
      <circle class="dot-accent" cx="117" cy="210" r="3" />
      <path class="l l-thin l-dash" d="M324 222 L304 155" />
      <circle class="dot-accent" cx="304" cy="155" r="3" />
      <path class="l l-thin l-dash" d="M397 64 L414 122" />
      <circle class="dot-accent" cx="414" cy="122" r="3" />
      <path class="l l-thin l-dash" d="M631 115 L616 62" />
      <circle class="dot-accent" cx="616" cy="62" r="3" />
      <circle class="dot" cx="134" cy="268" r="6" />
      <circle class="dot" cx="194" cy="187" r="6" />
      <circle class="dot" cx="324" cy="222" r="6" />
      <circle class="dot" cx="397" cy="64" r="6" />
      <circle class="dot" cx="510" cy="93" r="6" />
      <circle class="dot" cx="631" cy="115" r="6" />
      <text class="t-sm" x="134" y="290">karınca</text>
      <text class="t-sm" x="194" y="209">fare</text>
      <text class="t-sm" x="324" y="244">kedi</text>
      <text class="t-sm" x="397" y="48">at</text>
      <text class="t-sm" x="510" y="115">fil</text>
      <text class="t-sm" x="631" y="137">balina</text>
      <path class="l-accent" d="M200 186 L502 96" marker-end="url(#vcb9-ah)" />
      <text class="t-xs t-accent t-start" x="366" y="162">fil − fare: büyüklük yönü</text>
    </svg>
  </DiagramFrame>
</template>
