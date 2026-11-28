<template>
  <DiagramFrame caption="Yapay zeka etiğinin altı ana sorusu. Her kutu bir sistemi değerlendirirken sorulması gereken bir soruyu gösterir. Sorular birbirinden bağımsız değildir: örneğin şeffaflık olmadan hesap verebilirlik de zorlaşır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="yzi4-title yzi4-desc">
      <title id="yzi4-title">Yapay zeka etiğinin ana konuları</title>
      <desc id="yzi4-desc">Ortada yapay zeka sistemi kutusu, solda önyargı ve adillik, mahremiyet, şeffaflık; sağda hesap verebilirlik, güvenlik, toplum ve emek kutuları. Her kutuda bir soru yazar ve hepsi ortadaki kutuya çizgiyle bağlıdır.</desc>

      <path class="l l-thin" d="M230 50 H300 V130" />
      <path class="l l-thin" d="M230 150 H275" />
      <path class="l l-thin" d="M230 250 H300 V170" />
      <path class="l l-thin" d="M490 50 H420 V130" />
      <path class="l l-thin" d="M490 150 H445" />
      <path class="l l-thin" d="M490 250 H420 V170" />

      <rect class="n-accent" x="275" y="115" width="170" height="70" rx="8" />
      <text class="t-b t-on-accent" x="360" y="140">Yapay zeka</text>
      <text class="t-b t-on-accent" x="360" y="160">sistemi</text>

      <rect class="n-danger" x="20" y="18" width="210" height="64" rx="6" />
      <text class="t-b t-on-danger" x="125" y="40">Önyargı ve adillik</text>
      <text class="t-sm t-on-danger" x="125" y="62">kim dezavantajlı kalıyor?</text>

      <rect class="n-info" x="20" y="118" width="210" height="64" rx="6" />
      <text class="t-b t-on-info" x="125" y="140">Mahremiyet</text>
      <text class="t-sm t-on-info" x="125" y="162">veri kimden, nasıl alındı?</text>

      <rect class="n" x="20" y="218" width="210" height="64" rx="6" />
      <text class="t-b" x="125" y="240">Şeffaflık</text>
      <text class="t-sm t-muted" x="125" y="262">karar nasıl verildi?</text>

      <rect class="n-warn" x="490" y="18" width="210" height="64" rx="6" />
      <text class="t-b t-on-warn" x="595" y="40">Hesap verebilirlik</text>
      <text class="t-sm t-on-warn" x="595" y="62">hata olunca kim sorumlu?</text>

      <rect class="n" x="490" y="118" width="210" height="64" rx="6" />
      <text class="t-b" x="595" y="140">Güvenlik</text>
      <text class="t-sm t-muted" x="595" y="162">kötüye kullanım, saldırı</text>

      <rect class="n-tip" x="490" y="218" width="210" height="64" rx="6" />
      <text class="t-b t-on-tip" x="595" y="240">Toplum ve emek</text>
      <text class="t-sm t-on-tip" x="595" y="262">işler, güç, bilgi ortamı</text>
    </svg>
  </DiagramFrame>
</template>
