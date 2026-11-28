<template>
  <DiagramFrame caption="T5'in ön eğitim hedefi olan aralık bozma. Özgün metinden bazı ardışık token grupları (aralıklar) seçilir. Girdide her aralığın yerine tek bir nöbetçi token konur; hedef ise yalnızca silinen parçaları, önlerinde kendi nöbetçileriyle birlikte içerir. Hedefin sonundaki son nöbetçi, listenin bittiğini söyler. Türkçe cümle örnek amaçlıdır; T5 İngilizce metinle eğitildi.">
    <svg viewBox="0 0 720 236" role="img" aria-labelledby="lmj7-title lmj7-desc">
      <title id="lmj7-title">T5'te aralık bozma: girdi ve hedef</title>
      <desc id="lmj7-desc">Üç satır token. Birinci satırda özgün cümle: geçen hafta beni partine davet ettiğin için çok teşekkür ederim; hafta ile davet ettiğin vurgulanmıştır. İkinci satırda girdi: bu parçaların yerinde X0 ve X1 nöbetçileri vardır. Üçüncü satırda hedef: X0 hafta X1 davet ettiğin X2.</desc>

      <text class="t-sm t-b t-end" x="134" y="41">Özgün metin</text>
      <rect class="n" x="148" y="24" width="44" height="34" rx="5" />
      <text class="t-xs" x="170" y="41">geçen</text>
      <rect class="n-warn" x="197" y="24" width="44" height="34" rx="5" />
      <text class="t-xs t-on-warn" x="219" y="41">hafta</text>
      <rect class="n" x="246" y="24" width="37" height="34" rx="5" />
      <text class="t-xs" x="264.5" y="41">beni</text>
      <rect class="n" x="288" y="24" width="56" height="34" rx="5" />
      <text class="t-xs" x="316" y="41">partine</text>
      <rect class="n-warn" x="349" y="24" width="44" height="34" rx="5" />
      <text class="t-xs t-on-warn" x="371" y="41">davet</text>
      <rect class="n-warn" x="398" y="24" width="56" height="34" rx="5" />
      <text class="t-xs t-on-warn" x="426" y="41">ettiğin</text>
      <rect class="n" x="459" y="24" width="37" height="34" rx="5" />
      <text class="t-xs" x="477.5" y="41">için</text>
      <rect class="n" x="501" y="24" width="31" height="34" rx="5" />
      <text class="t-xs" x="516.5" y="41">çok</text>
      <rect class="n" x="537" y="24" width="62" height="34" rx="5" />
      <text class="t-xs" x="568" y="41">teşekkür</text>
      <rect class="n" x="604" y="24" width="50" height="34" rx="5" />
      <text class="t-xs" x="629" y="41">ederim</text>

      <text class="t-sm t-b t-end" x="134" y="97">Girdi</text>
      <text class="t-xs t-muted t-end" x="134" y="114">kodlayıcıya</text>
      <rect class="n" x="148" y="88" width="44" height="34" rx="5" />
      <text class="t-xs" x="170" y="105">geçen</text>
      <rect class="n-accent" x="197" y="88" width="37" height="34" rx="5" />
      <text class="t-xs t-on-accent t-b" x="215.5" y="105">&lt;X0&gt;</text>
      <rect class="n" x="239" y="88" width="37" height="34" rx="5" />
      <text class="t-xs" x="257.5" y="105">beni</text>
      <rect class="n" x="281" y="88" width="56" height="34" rx="5" />
      <text class="t-xs" x="309" y="105">partine</text>
      <rect class="n-accent" x="342" y="88" width="37" height="34" rx="5" />
      <text class="t-xs t-on-accent t-b" x="360.5" y="105">&lt;X1&gt;</text>
      <rect class="n" x="384" y="88" width="37" height="34" rx="5" />
      <text class="t-xs" x="402.5" y="105">için</text>
      <rect class="n" x="426" y="88" width="31" height="34" rx="5" />
      <text class="t-xs" x="441.5" y="105">çok</text>
      <rect class="n" x="462" y="88" width="62" height="34" rx="5" />
      <text class="t-xs" x="493" y="105">teşekkür</text>
      <rect class="n" x="529" y="88" width="50" height="34" rx="5" />
      <text class="t-xs" x="554" y="105">ederim</text>

      <text class="t-sm t-b t-end" x="134" y="161">Hedef</text>
      <text class="t-xs t-muted t-end" x="134" y="178">kod çözücüye</text>
      <rect class="n-accent" x="148" y="152" width="37" height="34" rx="5" />
      <text class="t-xs t-on-accent t-b" x="166.5" y="169">&lt;X0&gt;</text>
      <rect class="n-warn" x="190" y="152" width="44" height="34" rx="5" />
      <text class="t-xs t-on-warn" x="212" y="169">hafta</text>
      <rect class="n-accent" x="239" y="152" width="37" height="34" rx="5" />
      <text class="t-xs t-on-accent t-b" x="257.5" y="169">&lt;X1&gt;</text>
      <rect class="n-warn" x="281" y="152" width="44" height="34" rx="5" />
      <text class="t-xs t-on-warn" x="303" y="169">davet</text>
      <rect class="n-warn" x="330" y="152" width="56" height="34" rx="5" />
      <text class="t-xs t-on-warn" x="358" y="169">ettiğin</text>
      <rect class="n-accent" x="391" y="152" width="37" height="34" rx="5" />
      <text class="t-xs t-on-accent t-b" x="409.5" y="169">&lt;X2&gt;</text>

      <text class="t-xs t-muted t-start" x="148" y="218">Gerçek T5 sözlüğünde nöbetçilerin adı extra_id_0, extra_id_1… biçimindedir.</text>
    </svg>
  </DiagramFrame>
</template>
