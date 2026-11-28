<template>
  <DiagramFrame caption="Bir .NET nesnesinin hayatı. new ile oluşturulur, metotları çağrıldıkça durumu değişir. Dış bir kaynak tutuyorsa Dispose ile o kaynak hemen bırakılabilir; nesne bundan sonra da bellekte durur. Son referans da gidince nesne erişilemez olur. Bundan sonrası çöp toplayıcının işidir: Nesneyi ne zaman bulacağını ve belleğini ne zaman geri alacağını o belirler.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="opf7-title opf7-desc">
      <title id="opf7-title">Nesne yaşam döngüsünün aşamaları</title>
      <desc id="opf7-desc">Soldan sağa beş aşama: 1. Oluşturma, new ile örnekleme ve başlatma. 2. Kullanım, metot çağrıları ve durum değişiklikleri. 3. Erişilemez, son referans da gitti. 4. Toplama, çöp toplayıcı nesneyi bulur, sonlandırıcısı varsa çalıştırır. 5. Geri kazanma, bellek yeni nesnelere açılır. Kullanım ile erişilemez arasında, üstte kesik çizgili bir Dispose kutusu: dış kaynaklar bırakılır, nesne hala bellekte. Altta iki ayraç: ilk üç aşamanın zamanını sizin kodunuz, son ikisinin zamanını çöp toplayıcı belirler.</desc>
      <defs>
        <marker id="opf7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="230" y="14" width="200" height="54" rx="6" />
      <text class="t-sm t-b t-mono" x="330" y="32">Dispose()</text>
      <text class="t-xs t-muted" x="330" y="52">dış kaynak bırakılır, nesne durur</text>
      <path class="l l-dash" d="M252 68 V96" marker-end="url(#opf7-ah)" />
      <path class="l l-dash" d="M408 68 V96" marker-end="url(#opf7-ah)" />

      <rect class="n-accent" x="20" y="100" width="124" height="80" rx="6" />
      <text class="t-sm t-b t-on-accent" x="82" y="120">1. Oluşturma</text>
      <text class="t-xs t-mono t-on-accent" x="82" y="142">new</text>
      <text class="t-xs t-on-accent" x="82" y="160">örnekleme, başlatma</text>

      <path class="l" d="M144 140 H156" marker-end="url(#opf7-ah)" />
      <rect class="n-info" x="160" y="100" width="124" height="80" rx="6" />
      <text class="t-sm t-b t-on-info" x="222" y="120">2. Kullanım</text>
      <text class="t-xs t-on-info" x="222" y="142">metot çağrıları,</text>
      <text class="t-xs t-on-info" x="222" y="160">durum değişir</text>

      <path class="l" d="M284 140 H296" marker-end="url(#opf7-ah)" />
      <rect class="n-warn" x="300" y="100" width="124" height="80" rx="6" />
      <text class="t-sm t-b t-on-warn" x="362" y="120">3. Erişilemez</text>
      <text class="t-xs t-on-warn" x="362" y="142">son referans</text>
      <text class="t-xs t-on-warn" x="362" y="160">da gitti</text>

      <path class="l" d="M424 140 H436" marker-end="url(#opf7-ah)" />
      <rect class="n-plain" x="440" y="100" width="124" height="80" rx="6" />
      <text class="t-sm t-b" x="502" y="120">4. Toplama</text>
      <text class="t-xs" x="502" y="142">GC nesneyi bulur;</text>
      <text class="t-xs" x="502" y="160">sonlandırıcı çalışabilir</text>

      <path class="l" d="M564 140 H576" marker-end="url(#opf7-ah)" />
      <rect class="n-tip" x="580" y="100" width="124" height="80" rx="6" />
      <text class="t-sm t-b t-on-tip" x="642" y="120">5. Geri kazanma</text>
      <text class="t-xs t-on-tip" x="642" y="142">bellek yeni</text>
      <text class="t-xs t-on-tip" x="642" y="160">nesnelere açılır</text>

      <path class="l l-thin" d="M20 200 V208 H424 V200" />
      <text class="t-xs t-muted" x="222" y="224">zamanını sizin kodunuz belirler</text>
      <text class="t-xs t-muted" x="222" y="240">belirli bir satırda olur</text>

      <path class="l l-thin" d="M440 200 V208 H704 V200" />
      <text class="t-xs t-muted" x="572" y="224">zamanını çöp toplayıcı belirler</text>
      <text class="t-xs t-muted" x="572" y="240">ne zaman olacağı belirsizdir</text>

      <path class="l l-thin l-dash" d="M690 180 V268 H40 V184" marker-end="url(#opf7-ah)" />
      <text class="t-xs t-muted" x="362" y="282">aynı bellek, sonraki new'lara verilir</text>
    </svg>
  </DiagramFrame>
</template>
