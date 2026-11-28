<template>
  <DiagramFrame caption="Üst satır: üç deyim art arda yazılmıştır; her birinin sonundaki noktalı virgül, motora o deyimin bittiğini söyler. Alt satır: gövdesi bir blokla biten yapılar (if, for, while, fonksiyon ve sınıf bildirimleri) kapanış süslü parantezi ile biter, ayrıca noktalı virgül istemez.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="d1-title d1-desc">
      <title id="d1-title">Noktalı virgül deyimleri sonlandırır</title>
      <desc id="d1-desc">Üstte let toplam = 0, toplam += 5 ve console.log(toplam) deyimleri yan yana kutularda durur; her kutunun ardından vurgulu bir noktalı virgül kutusu gelir. Altta if (hazir) bloğu ve function f() bildirimi yer alır; bunlar noktalı virgülle değil kapanış süslü parantezi ile biter.</desc>
      <defs>
        <marker id="d1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="360" y="24">Noktalı virgülle biten deyimler</text>

      <rect class="n" x="82" y="44" width="140" height="44" rx="6" />
      <text class="t-mono" x="152" y="66">let toplam = 0</text>
      <rect class="n-accent" x="222" y="44" width="28" height="44" rx="4" />
      <text class="t-mono t-b t-on-accent" x="236" y="66">;</text>

      <rect class="n" x="266" y="44" width="120" height="44" rx="6" />
      <text class="t-mono" x="326" y="66">toplam += 5</text>
      <rect class="n-accent" x="386" y="44" width="28" height="44" rx="4" />
      <text class="t-mono t-b t-on-accent" x="400" y="66">;</text>

      <rect class="n" x="430" y="44" width="180" height="44" rx="6" />
      <text class="t-mono" x="520" y="66">console.log(toplam)</text>
      <rect class="n-accent" x="610" y="44" width="28" height="44" rx="4" />
      <text class="t-mono t-b t-on-accent" x="624" y="66">;</text>

      <text class="t-sm t-muted" x="152" y="106">bildirim (declaration)</text>
      <text class="t-sm t-muted" x="326" y="106">ifade deyimi</text>
      <text class="t-sm t-muted" x="520" y="106">ifade deyimi</text>

      <path class="l-accent" d="M236 88 V124 H400" />
      <path class="l-accent" d="M400 88 V124" />
      <path class="l-accent" d="M624 88 V124 H400" />
      <path class="l-accent" d="M400 124 V134" marker-end="url(#d1-ah)" />
      <text class="t-sm t-accent" x="400" y="150">her ; bir deyimi kapatır; sonraki deyim ondan sonra başlar</text>

      <text class="t-b" x="360" y="190">Blokla biten yapılar noktalı virgül istemez</text>

      <rect class="n" x="117" y="208" width="196" height="44" rx="6" />
      <text class="t-mono" x="215" y="230">if (hazir) { baslat()</text>
      <rect class="n-tip" x="313" y="208" width="28" height="44" rx="4" />
      <text class="t-mono t-b t-on-tip" x="327" y="230">}</text>

      <rect class="n" x="365" y="208" width="210" height="44" rx="6" />
      <text class="t-mono" x="470" y="230">function f() { return 1</text>
      <rect class="n-tip" x="575" y="208" width="28" height="44" rx="4" />
      <text class="t-mono t-b t-on-tip" x="589" y="230">}</text>

      <text class="t-sm t-muted" x="229" y="270">if deyimi: gövdesi bir blok</text>
      <text class="t-sm t-muted" x="484" y="270">fonksiyon bildirimi</text>
    </svg>
  </DiagramFrame>
</template>
