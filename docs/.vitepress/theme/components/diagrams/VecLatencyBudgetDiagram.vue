<template>
  <DiagramFrame caption="Bir sohbet uygulamasında ilk token'a kadar geçen süre için örnek bir gecikme bütçesi (sayılar örnektir, ölçüm değildir). Getirme adımları (gömme vektörü, vektör araması, yeniden sıralama) toplam bütçenin küçük bir payını alır ve LLM'e geri kalan süre kalır. Vektör araması tek başına en küçük kalemdir; ama p99 değeri kötüyse her yüz kullanıcıdan birinin cevabını geciktirir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="vcg14-title vcg14-desc">
      <title id="vcg14-title">Sohbet cevabı için örnek gecikme bütçesi</title>
      <desc id="vcg14-desc">800 milisaniyelik yatay bir çubuk. Soldaki küçük parçalar: sorgunun gömme vektörü 25 ms, vektör araması 10 ms, yeniden sıralama 40 ms, prompt'u kurma 5 ms. Çubuğun geri kalanı, 720 ms, LLM'in ilk token'ı içindir.</desc>
      <text class="t-sm t-b t-start" x="20" y="24">Hedef: ilk token 800 ms içinde (p50)</text>
      <rect class="n-info" x="20.0" y="140" width="21.2" height="44" />
      <path class="l l-thin" d="M31 140 V66 H170" />
      <text class="t-xs t-start" x="176" y="66">sorgunun gömme vektörü: 25 ms</text>
      <rect class="n-accent" x="41.2" y="140" width="8.5" height="44" />
      <path class="l l-thin" d="M46 140 V86 H170" />
      <text class="t-xs t-start" x="176" y="86">vektör araması: 10 ms</text>
      <rect class="n-tip" x="49.8" y="140" width="34.0" height="44" />
      <path class="l l-thin" d="M67 140 V106 H170" />
      <text class="t-xs t-start" x="176" y="106">yeniden sıralama: 40 ms</text>
      <rect class="n-strong" x="83.8" y="140" width="4.2" height="44" />
      <path class="l l-thin" d="M86 140 V126 H170" />
      <text class="t-xs t-start" x="176" y="126">prompt'u kurma: 5 ms</text>
      <rect class="n-warn" x="88.0" y="140" width="612.0" height="44" />
      <text class="t-sm t-b t-on-warn" x="394" y="162">LLM'in ilk token'ı: 720 ms</text>
      <path class="l-accent" d="M20 196 V204 H88 V196" />
      <text class="t-xs t-b t-accent t-start" x="20" y="220">getirme ve hazırlık: 80 ms (%10)</text>
      <text class="t-xs t-muted" x="20" y="240">0 ms</text>
      <text class="t-xs t-muted" x="190" y="240">200 ms</text>
      <text class="t-xs t-muted" x="360" y="240">400 ms</text>
      <text class="t-xs t-muted" x="530" y="240">600 ms</text>
      <text class="t-xs t-muted" x="700" y="240">800 ms</text>
    </svg>
  </DiagramFrame>
</template>
