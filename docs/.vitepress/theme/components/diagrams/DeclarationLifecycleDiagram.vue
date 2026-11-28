<template>
  <DiagramFrame caption="Bir adın üç anı: kapsama girildiğinde ad kaydedilir (bildirim), bildirim satırı çalışınca ilk değerini alır (ilk değer verme), sonraki satırlarda değeri değiştirilebilir (atama). let ve const adları kapsamın başından bildirim satırına kadar başlatılmamış durumdadır; var ise baştan undefined değerini taşır. const bir bağa ikinci kez değer yazılamaz.">
    <svg viewBox="0 0 720 296" role="img" aria-labelledby="a10-title a10-desc">
      <title id="a10-title">Bildirim, ilk değer verme ve atama</title>
      <desc id="a10-desc">Üç sütunlu bir tablo: kapsama giriş, bildirim satırı ve atama satırı. let satırında ad önce başlatılmamıştır ve okunursa ReferenceError verir; "let sayac;" satırından sonra undefined, "sayac = 5;" satırından sonra 5 olur. var satırında ad baştan undefined'dır, bildirim satırı değeri değiştirmez, atama ile 5 olur. const satırında ad önce başlatılmamıştır, "const PI = 3.14;" ile 3.14 olur, "PI = 3;" ataması TypeError verir.</desc>
      <defs>
        <marker id="a10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="255" y="34">1. Kapsama giriş</text>
      <text class="t-xs t-muted" x="255" y="54">adlar kaydedilir</text>
      <text class="t-b" x="435" y="34">2. Bildirim satırı</text>
      <text class="t-xs t-muted" x="435" y="54">ilk değer verilir</text>
      <text class="t-b" x="615" y="34">3. Atama satırı</text>
      <text class="t-xs t-muted" x="615" y="54">değer değiştirilir</text>
      <path class="l-accent" d="M170 70 H696" marker-end="url(#a10-ah)" />

      <rect class="n-strong" x="20" y="84" width="130" height="60" rx="6" />
      <text class="t-b t-mono" x="85" y="108">let</text>
      <text class="t-xs t-muted" x="85" y="128">blok kapsamlı</text>
      <rect class="n-danger" x="170" y="84" width="170" height="60" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="255" y="99">—</text>
      <text class="t-sm t-b t-on-danger" x="255" y="117">başlatılmamış</text>
      <text class="t-xs t-on-danger" x="255" y="133">okuma → ReferenceError</text>
      <rect class="n-tip" x="350" y="84" width="170" height="60" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="435" y="99">let sayac;</text>
      <text class="t-sm t-b t-on-tip" x="435" y="117">undefined</text>
      <text class="t-xs t-on-tip" x="435" y="133">ilk değer yazılmadı</text>
      <rect class="n-tip" x="530" y="84" width="170" height="60" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="615" y="99">sayac = 5;</text>
      <text class="t-sm t-b t-on-tip" x="615" y="117">5</text>
      <text class="t-xs t-on-tip" x="615" y="133">atama</text>

      <rect class="n-strong" x="20" y="152" width="130" height="60" rx="6" />
      <text class="t-b t-mono" x="85" y="176">var</text>
      <text class="t-xs t-muted" x="85" y="196">fonksiyon kapsamlı</text>
      <rect class="n" x="170" y="152" width="170" height="60" rx="6" />
      <text class="t-xs t-mono t-muted" x="255" y="167">—</text>
      <text class="t-sm t-b" x="255" y="185">undefined</text>
      <text class="t-xs t-muted" x="255" y="201">hemen hazır</text>
      <rect class="n" x="350" y="152" width="170" height="60" rx="6" />
      <text class="t-xs t-mono t-muted" x="435" y="167">var sayim;</text>
      <text class="t-sm t-b" x="435" y="185">undefined</text>
      <text class="t-xs t-muted" x="435" y="201">değer değişmez</text>
      <rect class="n" x="530" y="152" width="170" height="60" rx="6" />
      <text class="t-xs t-mono t-muted" x="615" y="167">sayim = 5;</text>
      <text class="t-sm t-b" x="615" y="185">5</text>
      <text class="t-xs t-muted" x="615" y="201">atama</text>

      <rect class="n-strong" x="20" y="220" width="130" height="60" rx="6" />
      <text class="t-b t-mono" x="85" y="244">const</text>
      <text class="t-xs t-muted" x="85" y="264">ilk değer zorunlu</text>
      <rect class="n-danger" x="170" y="220" width="170" height="60" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="255" y="235">—</text>
      <text class="t-sm t-b t-on-danger" x="255" y="253">başlatılmamış</text>
      <text class="t-xs t-on-danger" x="255" y="269">okuma → ReferenceError</text>
      <rect class="n-tip" x="350" y="220" width="170" height="60" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="435" y="235">const PI = 3.14;</text>
      <text class="t-sm t-b t-on-tip" x="435" y="253">3.14</text>
      <text class="t-xs t-on-tip" x="435" y="269">ilk değer verildi</text>
      <rect class="n-danger" x="530" y="220" width="170" height="60" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="615" y="235">PI = 3;</text>
      <text class="t-sm t-b t-on-danger" x="615" y="253">TypeError</text>
      <text class="t-xs t-on-danger" x="615" y="269">sabite atanamaz</text>
    </svg>
  </DiagramFrame>
</template>
