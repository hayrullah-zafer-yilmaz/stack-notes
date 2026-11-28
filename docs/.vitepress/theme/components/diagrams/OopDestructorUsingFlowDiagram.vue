<template>
  <DiagramFrame caption="using bloğu derleyici tarafından try ve finally yapısına çevrilir. Blok normal biterse de bir istisnayla terk edilirse de finally içindeki Dispose çalışır; ardından program bloğun sonrasından devam eder ya da istisna yukarı iletilir. Sağdaki kod basitleştirilmiştir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="ope6-title ope6-desc">
      <title id="ope6-title">using bloğunun try ve finally yapısına çevrilmesi</title>
      <desc id="ope6-desc">Solda yazdığınız kod: using ile Gunluk oluşturulan blok ve içinde gunluk.Yaz çağrısı. Bir ok bunu sağdaki akışa bağlar. Sağda try kutusu, ondan çıkan iki ok: normal bitiş ve istisna. İki ok da finally içinde gunluk.Dispose çağrısının bulunduğu kutuya girer. Oradan son kutuya ok iner: blok sonrasına geç ya da istisnayı ilet.</desc>
      <defs>
        <marker id="ope6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="ope6-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="ope6-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="160" y="22">yazdığınız kod</text>
      <rect class="n-plain" x="20" y="40" width="280" height="120" rx="6" />
      <text class="t-xs t-mono t-start" x="34" y="66">using (var gunluk = new Gunluk(yol))</text>
      <text class="t-xs t-mono t-start" x="34" y="88">{</text>
      <text class="t-xs t-mono t-start" x="58" y="110">gunluk.Yaz("...");</text>
      <text class="t-xs t-mono t-start" x="34" y="132">}</text>

      <text class="t-xs t-muted" x="340" y="96">derleyici</text>
      <text class="t-xs t-muted" x="340" y="110">çevirir</text>
      <path class="l" d="M300 128 H376" marker-end="url(#ope6-ah)" />

      <text class="t-xs t-muted" x="530" y="22">derleyicinin ürettiği yapı</text>
      <rect class="n" x="380" y="40" width="300" height="44" rx="6" />
      <text class="t-sm t-mono" x="530" y="62">try { gunluk.Yaz("..."); }</text>

      <path class="l-tip" d="M450 84 V146" marker-end="url(#ope6-aht)" />
      <text class="t-xs t-tip t-start" x="458" y="116">normal bitiş</text>
      <path class="l-danger" d="M610 84 V146" marker-end="url(#ope6-ahd)" />
      <text class="t-xs t-danger t-start" x="618" y="116">istisna</text>

      <rect class="n-accent" x="380" y="150" width="300" height="44" rx="6" />
      <text class="t-sm t-mono t-b t-on-accent" x="530" y="172">finally { gunluk.Dispose(); }</text>

      <path class="l" d="M530 194 V226" marker-end="url(#ope6-ah)" />
      <rect class="n" x="380" y="230" width="300" height="44" rx="6" />
      <text class="t-sm" x="530" y="252">bloğun sonrasına geç ya da istisnayı ilet</text>
    </svg>
  </DiagramFrame>
</template>
