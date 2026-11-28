<template>
  <DiagramFrame caption="Bir C# niteliğinin yolculuğu. Derleme anında nitelik yalnızca derlenmiş programın üst verisine yazılır; bellekte henüz bir nitelik nesnesi yoktur. Çalışma anında doğrulayıcı yansımayla özelliğin niteliğini ister; o anda yeni bir EnFazlaAttribute nesnesi oluşturulur ve doğrulayıcı kararını onun taşıdığı değere göre verir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="opd13-title opd13-desc">
      <title id="opd13-title">C# niteliğinin kaynak koddan çalışma anına yolculuğu</title>
      <desc id="opd13-desc">Üst sırada derleme anı: kaynak koddaki EnFazla(20) niteliği derleyiciden geçip derlenmiş programın üst verisine yazılıyor. Alt sırada çalışma anı: yansıma GetCustomAttribute ile niteliği istiyor ve Uzunluk değeri 20 olan yeni bir nitelik nesnesi oluşuyor. Doğrulayıcı 24 karakterin 20'den büyük olduğunu görüyor ve Sehir en fazla 20 karakter olabilir hatasını üretiyor.</desc>
      <defs>
        <marker id="opd13-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted t-start" x="20" y="16">derleme anı</text>

      <rect class="n-strong" x="20" y="28" width="200" height="92" rx="6" />
      <text class="t-xs t-b" x="120" y="48">kaynak kod</text>
      <text class="t-xs t-mono t-accent" x="120" y="74">[EnFazla(20)]</text>
      <text class="t-xs t-mono" x="120" y="96">string Sehir</text>

      <rect class="n" x="260" y="28" width="200" height="92" rx="6" />
      <text class="t-xs t-b" x="360" y="48">derleyici</text>
      <text class="t-xs" x="360" y="74">niteliği okur ve</text>
      <text class="t-xs" x="360" y="96">üst veriye yazar</text>

      <rect class="n-info" x="500" y="28" width="200" height="92" rx="6" />
      <text class="t-xs t-b t-on-info" x="600" y="48">derlenmiş program</text>
      <text class="t-xs t-mono t-on-info" x="600" y="74">Sehir: EnFazla(20)</text>
      <text class="t-xs t-on-info" x="600" y="96">nesne yok, yalnızca bilgi</text>

      <path class="l" d="M220 74 H256" marker-end="url(#opd13-ah)" />
      <path class="l" d="M460 74 H496" marker-end="url(#opd13-ah)" />

      <text class="t-xs t-muted t-start" x="20" y="164">çalışma anı</text>

      <path class="l" d="M600 120 V172" marker-end="url(#opd13-ah)" />

      <rect class="n-accent" x="500" y="176" width="200" height="96" rx="6" />
      <text class="t-xs t-b t-on-accent" x="600" y="196">yansıma</text>
      <text class="t-xs t-mono t-on-accent" x="600" y="222">GetCustomAttribute()</text>
      <text class="t-xs t-on-accent" x="600" y="248">yeni nesne: Uzunluk = 20</text>

      <rect class="n-tip" x="260" y="176" width="200" height="96" rx="6" />
      <text class="t-xs t-b t-on-tip" x="360" y="196">Dogrulayici</text>
      <text class="t-xs t-mono t-on-tip" x="360" y="222">deger.Length = 24</text>
      <text class="t-xs t-on-tip" x="360" y="248">24 &gt; 20 mi? evet</text>

      <rect class="n-danger" x="20" y="176" width="200" height="96" rx="6" />
      <text class="t-xs t-b t-on-danger" x="120" y="196">sonuç</text>
      <text class="t-xs t-on-danger" x="120" y="222">✗ Sehir en fazla</text>
      <text class="t-xs t-on-danger" x="120" y="248">20 karakter olabilir</text>

      <path class="l" d="M500 224 H464" marker-end="url(#opd13-ah)" />
      <path class="l" d="M260 224 H224" marker-end="url(#opd13-ah)" />
    </svg>
  </DiagramFrame>
</template>
