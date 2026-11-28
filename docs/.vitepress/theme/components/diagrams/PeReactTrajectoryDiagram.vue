<template>
  <DiagramFrame caption="Sayfadaki Python örneğinin ReAct izinden bir kesit ve her satırı kimin yazdığı. Düşünce ve eylem satırlarını model, gözlem satırlarını program yazar. Modelin eylemden sonra kendi uydurduğu gözlem satırı, durdurma dizisi sayesinde prompt'a hiç girmez; yerine aracın gerçek sonucu eklenir.">
    <svg viewBox="0 0 720 360" role="img" aria-labelledby="ped12-title ped12-desc">
      <title id="ped12-title">Bir ReAct izi: düşünce, eylem, gözlem</title>
      <desc id="ped12-desc">Satır satır bir iz. Kullanıcı: soru. Model: düşünce, iki deponun koli sayısını bulmalıyım. Model: eylem, ara Ankara deposu. Model tarafından uydurulan ve durdurma dizisiyle kesilen satır: Gözlem, Ankara'da 2000 koli var. Program: gözlem, Ankara deposunda 1250 koli bekliyor. Model: düşünce ve eylem, ara İzmir deposu. Program: gözlem, 830 koli. Model: eylem, hesapla. Program: gözlem 1768.0. Model: eylem, bitir.</desc>

      <text class="t-xs t-muted" x="70" y="16">yazan</text>
      <text class="t-xs t-muted t-start" x="142" y="16">prompt'a eklenen satır</text>

      <rect class="n-strong" x="20" y="26" width="100" height="28" rx="4" />
      <text class="t-xs t-b" x="70" y="40">kullanıcı</text>
      <rect class="n" x="130" y="26" width="570" height="28" rx="4" />
      <text class="t-xs t-mono t-start" x="142" y="40">Soru: Ankara ve İzmir depolarında toplam kaç hasarsız koli var?</text>

      <rect class="n-accent" x="20" y="60" width="100" height="28" rx="4" />
      <text class="t-xs t-b t-on-accent" x="70" y="74">model</text>
      <rect class="n" x="130" y="60" width="570" height="28" rx="4" />
      <text class="t-xs t-mono t-start" x="142" y="74">Düşünce: İki deponun koli sayısını bulmalıyım. Önce Ankara.</text>

      <rect class="n-accent" x="20" y="94" width="100" height="28" rx="4" />
      <text class="t-xs t-b t-on-accent" x="70" y="108">model</text>
      <rect class="n" x="130" y="94" width="570" height="28" rx="4" />
      <text class="t-xs t-mono t-start" x="142" y="108">Eylem: ara[Ankara deposu]</text>

      <rect class="n-danger" x="20" y="128" width="100" height="28" rx="4" />
      <text class="t-xs t-b t-on-danger" x="70" y="142">model</text>
      <rect class="n-ghost" x="130" y="128" width="570" height="28" rx="4" />
      <text class="t-xs t-mono t-start t-danger" x="142" y="142">Gözlem: Ankara'da 2000 koli var.</text>
      <path class="l-danger" d="M140 142 H372" />
      <text class="t-xs t-danger t-end" x="690" y="142">durdurma dizisi keser, prompt'a girmez</text>

      <rect class="n-tip" x="20" y="162" width="100" height="28" rx="4" />
      <text class="t-xs t-b t-on-tip" x="70" y="176">program</text>
      <rect class="n" x="130" y="162" width="570" height="28" rx="4" />
      <text class="t-xs t-mono t-start" x="142" y="176">Gözlem: Ankara deposunda 1250 koli bekliyor.</text>

      <rect class="n-accent" x="20" y="196" width="100" height="28" rx="4" />
      <text class="t-xs t-b t-on-accent" x="70" y="210">model</text>
      <rect class="n" x="130" y="196" width="570" height="28" rx="4" />
      <text class="t-xs t-mono t-start" x="142" y="210">Düşünce: Şimdi İzmir deposuna bakmalıyım. Eylem: ara[İzmir deposu]</text>

      <rect class="n-tip" x="20" y="230" width="100" height="28" rx="4" />
      <text class="t-xs t-b t-on-tip" x="70" y="244">program</text>
      <rect class="n" x="130" y="230" width="570" height="28" rx="4" />
      <text class="t-xs t-mono t-start" x="142" y="244">Gözlem: İzmir deposunda 830 koli bekliyor.</text>

      <text class="t-xs t-muted" x="410" y="270">...</text>

      <rect class="n-accent" x="20" y="282" width="100" height="28" rx="4" />
      <text class="t-xs t-b t-on-accent" x="70" y="296">model</text>
      <rect class="n" x="130" y="282" width="570" height="28" rx="4" />
      <text class="t-xs t-mono t-start" x="142" y="296">Eylem: hesapla[(1250 + 830) * 0.85]</text>

      <rect class="n-tip" x="20" y="316" width="100" height="28" rx="4" />
      <text class="t-xs t-b t-on-tip" x="70" y="330">program</text>
      <rect class="n" x="130" y="316" width="570" height="28" rx="4" />
      <text class="t-xs t-mono t-start" x="142" y="330">Gözlem: 1768.0        →  sonra model: Eylem: bitir[1768 hasarsız koli]</text>
    </svg>
  </DiagramFrame>
</template>
