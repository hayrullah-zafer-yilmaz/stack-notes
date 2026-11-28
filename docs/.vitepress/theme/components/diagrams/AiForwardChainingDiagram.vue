<template>
  <DiagramFrame caption="İleri zincirlemenin döngüsü. Motor olgulara bakar, koşulları tutan kuralları bulur, onların sonuçlarını olgulara ekler ve aynı işi yeni olgularla tekrarlar. Ateşlenecek kural kalmayınca durur. Sağdaki iz, sayfadaki çita örneğinin dört turudur.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="yzc9-title yzc9-desc">
      <title id="yzc9-title">İleri zincirleme döngüsü</title>
      <desc id="yzc9-desc">Olgular kutusundan Eşleştir kutusuna ok gider. Eşleştir'den, kural varsa Ateşle kutusuna, kural yoksa Dur kutusuna ok gider. Ateşle'den Olgular'a "yeni tur" diye dönen bir ok vardır. Sağda örnek iz: tur 1'de K3 memeli, tur 2'de K4 etçil, tur 3'te K5 çita sonucunu üretir, tur 4'te kural kalmaz.</desc>
      <defs>
        <marker id="yzc9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzc9-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="30" width="150" height="70" rx="6" />
      <text class="t-b t-on-accent" x="95" y="54">Olgular</text>
      <text class="t-xs t-on-accent" x="95" y="76">çalışma belleği</text>

      <rect class="n" x="220" y="30" width="150" height="70" rx="6" />
      <text class="t-b" x="295" y="50">Eşleştir</text>
      <text class="t-xs t-muted" x="295" y="70">koşulu tutan</text>
      <text class="t-xs t-muted" x="295" y="84">kuralları bul</text>

      <rect class="n" x="220" y="170" width="150" height="70" rx="6" />
      <text class="t-b" x="295" y="190">Ateşle</text>
      <text class="t-xs t-muted" x="295" y="210">sonuçları</text>
      <text class="t-xs t-muted" x="295" y="224">olgulara ekle</text>

      <rect class="n-tip" x="470" y="30" width="230" height="70" rx="6" />
      <text class="t-b t-on-tip" x="585" y="54">Dur</text>
      <text class="t-xs t-on-tip" x="585" y="76">yeni olgu çıkmadı</text>

      <path class="l" d="M170 65 H216" marker-end="url(#yzc9-ah)" />
      <path class="l" d="M295 100 V166" marker-end="url(#yzc9-ah)" />
      <text class="t-xs t-muted t-start" x="305" y="134">kural var</text>
      <path class="l" d="M370 65 H466" marker-end="url(#yzc9-ah)" />
      <text class="t-xs t-muted" x="418" y="54">kural yok</text>
      <path class="l-accent" d="M220 205 H95 V104" marker-end="url(#yzc9-ah-accent)" />
      <text class="t-xs t-accent t-end" x="88" y="150">yeni tur</text>

      <rect class="n-plain" x="470" y="124" width="230" height="136" rx="6" />
      <text class="t-b" x="585" y="144">Örnek iz</text>
      <text class="t-xs t-mono t-start" x="486" y="172">Tur 1: K3 → memeli</text>
      <text class="t-xs t-mono t-start" x="486" y="194">Tur 2: K4 → etçil</text>
      <text class="t-xs t-mono t-start" x="486" y="216">Tur 3: K5 → çita</text>
      <text class="t-xs t-mono t-start t-muted" x="486" y="238">Tur 4: kural yok, dur</text>
    </svg>
  </DiagramFrame>
</template>
