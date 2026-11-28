<template>
  <DiagramFrame caption="Lider-izleyici kopyalama. Her yazma önce liderin günlüğüne (WAL) eklenir, sonra aynı sırayla izleyicilere gönderilir. Her kopya günlükte nereye kadar uyguladığını bilir. B bir kayıt, C üç kayıt geride: C'ye gelen bir arama b3, b4 ve b5'i henüz bulamaz. C çökerse, geri geldiğinde baştan kopyalanmaz; günlükte kaldığı yerden devam eder.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vch5-title vch5-desc">
      <title id="vch5-title">Lider, izleyiciler ve kopyalama günlüğü</title>
      <desc id="vch5-desc">Soldaki istemci liderin kutusuna yazar. Liderin günlüğünde b1'den b5'e beş kayıt vardır. Lider iki izleyiciye ok çizer. İzleyici B dört kaydı uygulamıştır, beşincisi boştur. İzleyici C yalnızca iki kaydı uygulamıştır ve üç kayıt geridedir.</desc>
      <defs>
        <marker id="vch5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="14" y="122" width="110" height="56" rx="6" />
      <text class="t-sm t-b" x="69" y="142">İstemci</text>
      <text class="t-xs t-muted" x="69" y="162">yaz: b5</text>
      <path class="l" d="M124 150 H164" marker-end="url(#vch5-ah)" />

      <rect class="n-strong" x="170" y="96" width="222" height="108" rx="6" />
      <text class="t-sm t-b" x="281" y="116">Lider (A)</text>
      <text class="t-xs t-muted" x="281" y="134">bütün yazmalar buraya gelir</text>
      <rect class="n-accent" x="186" y="150" width="36" height="30" rx="3" />
      <rect class="n-accent" x="226" y="150" width="36" height="30" rx="3" />
      <rect class="n-accent" x="266" y="150" width="36" height="30" rx="3" />
      <rect class="n-accent" x="306" y="150" width="36" height="30" rx="3" />
      <rect class="n-accent" x="346" y="150" width="36" height="30" rx="3" />
      <text class="t-xs t-mono t-on-accent" x="204" y="165">b1</text>
      <text class="t-xs t-mono t-on-accent" x="244" y="165">b2</text>
      <text class="t-xs t-mono t-on-accent" x="284" y="165">b3</text>
      <text class="t-xs t-mono t-on-accent" x="324" y="165">b4</text>
      <text class="t-xs t-mono t-on-accent" x="364" y="165">b5</text>
      <text class="t-xs t-muted" x="281" y="194">günlük (WAL)</text>

      <path class="l" d="M392 130 H420 V85 H464" marker-end="url(#vch5-ah)" />
      <path class="l" d="M392 170 H420 V215 H464" marker-end="url(#vch5-ah)" />
      <text class="t-xs t-muted" x="430" y="143">günlüğü</text>
      <text class="t-xs t-muted" x="430" y="157">gönder</text>

      <rect class="n" x="470" y="30" width="232" height="104" rx="6" />
      <text class="t-sm t-b" x="586" y="50">İzleyici B</text>
      <rect class="n-accent" x="488" y="66" width="36" height="30" rx="3" />
      <rect class="n-accent" x="528" y="66" width="36" height="30" rx="3" />
      <rect class="n-accent" x="568" y="66" width="36" height="30" rx="3" />
      <rect class="n-accent" x="608" y="66" width="36" height="30" rx="3" />
      <rect class="n-ghost" x="648" y="66" width="36" height="30" rx="3" />
      <text class="t-xs t-mono t-on-accent" x="506" y="81">b1</text>
      <text class="t-xs t-mono t-on-accent" x="546" y="81">b2</text>
      <text class="t-xs t-mono t-on-accent" x="586" y="81">b3</text>
      <text class="t-xs t-mono t-on-accent" x="626" y="81">b4</text>
      <text class="t-xs t-mono t-muted" x="666" y="81">?</text>
      <text class="t-xs t-muted" x="586" y="116">1 kayıt geride</text>

      <rect class="n-warn" x="470" y="166" width="232" height="104" rx="6" />
      <text class="t-sm t-b t-on-warn" x="586" y="186">İzleyici C</text>
      <rect class="n-accent" x="488" y="202" width="36" height="30" rx="3" />
      <rect class="n-accent" x="528" y="202" width="36" height="30" rx="3" />
      <rect class="n-ghost" x="568" y="202" width="36" height="30" rx="3" />
      <rect class="n-ghost" x="608" y="202" width="36" height="30" rx="3" />
      <rect class="n-ghost" x="648" y="202" width="36" height="30" rx="3" />
      <text class="t-xs t-mono t-on-accent" x="506" y="217">b1</text>
      <text class="t-xs t-mono t-on-accent" x="546" y="217">b2</text>
      <text class="t-xs t-mono t-on-warn" x="586" y="217">?</text>
      <text class="t-xs t-mono t-on-warn" x="626" y="217">?</text>
      <text class="t-xs t-mono t-on-warn" x="666" y="217">?</text>
      <text class="t-xs t-on-warn" x="586" y="252">3 kayıt geride: aramada b3–b5 yok</text>
    </svg>
  </DiagramFrame>
</template>
