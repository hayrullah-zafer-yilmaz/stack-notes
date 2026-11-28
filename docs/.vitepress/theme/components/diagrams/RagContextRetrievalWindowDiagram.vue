<template>
  <DiagramFrame caption="Arama birimi ile bağlam birimi. Arama tek tek cümlelerde yapılır ve en iyi eşleşen cümle bulunur. Bağlama ise bu cümle ile her iki yanındaki komşusu girer; cevabı taşıyan 31 Mart cümlesi yalnızca pencere sayesinde bağlama girer. Pencere bölüm sınırında durmazsa başka bir bölümün cümlesi de bağlama sızar.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r02c-title r02c-desc">
      <title id="r02c-title">Cümle penceresiyle bağlam getirme</title>
      <desc id="r02c-desc">Yan yana beş cümle kutusu. İlk üçü Yıllık izin bölümünde, son ikisi Mazeret izni bölümündedir; aralarında kesik bir bölüm sınırı çizgisi vardır. İkinci cümle arama isabetidir. Altta bir köşeli ayraç ilk üç cümleyi kapsar ve pencere bir için bağlama giren metni gösterir. Daha altta kesik bir ayraç dört cümleyi kapsar ve pencere iki sınırı aşarsa başka bölümün de girdiğini gösterir.</desc>

      <text class="t-xs t-b t-muted" x="220" y="66">Bölüm: Yıllık izin</text>
      <text class="t-xs t-b t-muted" x="564" y="66">Bölüm: Mazeret izni</text>
      <path class="l l-thin l-dash" d="M424 48 V170" />
      <text class="t-xs t-muted" x="424" y="38">bölüm sınırı</text>

      <rect class="n-tip" x="24" y="90" width="128" height="56" rx="6" />
      <text class="t-xs t-on-tip" x="88" y="110">İzin hakkı</text>
      <text class="t-xs t-on-tip" x="88" y="126">1 Ocak'ta yenilenir</text>

      <rect class="n-accent" x="160" y="90" width="128" height="56" rx="6" />
      <text class="t-xs t-on-accent" x="224" y="110">Kullanılmayan gün</text>
      <text class="t-xs t-on-accent" x="224" y="126">sonraki yıla devreder</text>
      <text class="t-xs t-b t-accent" x="224" y="160">arama isabeti</text>

      <rect class="n-tip" x="296" y="90" width="124" height="56" rx="6" />
      <text class="t-xs t-on-tip" x="358" y="110">Bu hak</text>
      <text class="t-xs t-on-tip" x="358" y="126">31 Mart'ta sona erer</text>

      <rect class="n-plain" x="432" y="90" width="128" height="56" rx="6" />
      <text class="t-xs" x="496" y="110">Mazeret izni</text>
      <text class="t-xs" x="496" y="126">yılda 3 gün</text>

      <rect class="n-plain" x="568" y="90" width="128" height="56" rx="6" />
      <text class="t-xs" x="632" y="110">Mazeret izni</text>
      <text class="t-xs" x="632" y="126">devretmez</text>

      <path class="l-tip" d="M24 176 V184 H416 V176" />
      <text class="t-xs t-b t-tip" x="220" y="198">w = 1: bağlama giren metin</text>

      <path class="l-warn l-dash" d="M24 212 V220 H560 V212" />
      <text class="t-xs t-warn" x="292" y="236">w = 2 ve sınırda durmazsa: başka bölümün cümlesi de girer</text>
    </svg>
  </DiagramFrame>
</template>
