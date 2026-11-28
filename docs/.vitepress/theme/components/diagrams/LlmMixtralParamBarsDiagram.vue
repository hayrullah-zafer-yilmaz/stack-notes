<template>
  <DiagramFrame caption="Parametre sayıları milyar cinsinden, resmi config dosyalarındaki boyutlardan hesaplandı. Mixtral 8x7B'nin belleğe yüklenmesi gereken toplam parametresi 46,7 milyardır; ama her token için yalnızca 12,9 milyarı çalışır. Bu yüzden Mixtral, bellek açısından 47B'lik, hız açısından 13B'lik bir model gibi davranır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="lmk6-title lmk6-desc">
      <title id="lmk6-title">Mixtral 8x7B'nin toplam ve aktif parametreleri</title>
      <desc id="lmk6-desc">Dört yatay çubuk: Mistral 7B yoğun 7,2 milyar, Mixtral 8x7B aktif 12,9 milyar, Mixtral 8x7B toplam 46,7 milyar, Llama 2 70B yoğun 69,0 milyar parametre.</desc>

      <path class="l-axis" d="M220 24 V214" />

      <text class="t-sm t-start" x="24" y="44">Mistral 7B, yoğun</text>
      <rect class="n-info" x="220" y="30" width="43" height="28" rx="4" />
      <text class="t-sm t-b t-start" x="271" y="44">7,2</text>

      <text class="t-sm t-start" x="24" y="92">Mixtral 8x7B, aktif</text>
      <rect class="n-accent" x="220" y="78" width="77" height="28" rx="4" />
      <text class="t-sm t-b t-start" x="305" y="92">12,9</text>

      <text class="t-sm t-start" x="24" y="140">Mixtral 8x7B, toplam</text>
      <rect class="n-warn" x="220" y="126" width="280" height="28" rx="4" />
      <text class="t-sm t-b t-start" x="508" y="140">46,7</text>

      <text class="t-sm t-start" x="24" y="188">Llama 2 70B, yoğun</text>
      <rect class="n" x="220" y="174" width="414" height="28" rx="4" />
      <text class="t-sm t-b t-start" x="642" y="188">69,0</text>

      <text class="t-xs t-muted" x="360" y="240">Hız ve hesap maliyeti aktif parametreye, bellek ihtiyacı toplam parametreye bağlıdır.</text>
    </svg>
  </DiagramFrame>
</template>
