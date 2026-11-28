<template>
  <DiagramFrame caption="Sınıf değişmezini koruyan üç kapı. Yapıcı geçersiz bir başlangıcı, Kaydet metodu geçersiz bir değişikliği reddeder. Alanın private olması ise bu iki kapıyı atlayıp listeye doğrudan uzanan kodu derleme anında durdurur.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="opd4-title opd4-desc">
      <title id="opd4-title">Sınıf değişmezini koruyan üç kapı</title>
      <desc id="opd4-desc">Ortada Ders nesnesi ve değişmez kuralı var: öğrenci sayısı kontenjanı aşamaz. Solda iki kapı var: doğumda yapıcı, değişimde Kaydet metodu. İkisinden de nesneye ok gidiyor. Sağ üstte gizlilik kapısı: private _ogrenciler alanı. Sağ altta ders._ogrenciler.Add çağrısından çıkan kesikli kırmızı ok, CS0122 hatasıyla nesneye ulaşamadan duruyor.</desc>
      <defs>
        <marker id="opd4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opd4-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-tip" x="260" y="70" width="200" height="140" rx="8" />
      <text class="t-sm t-b t-on-tip" x="360" y="98">Ders nesnesi</text>
      <text class="t-xs t-on-tip" x="360" y="130">değişmez kural:</text>
      <text class="t-xs t-on-tip" x="360" y="152">öğrenci sayısı</text>
      <text class="t-xs t-on-tip" x="360" y="174">kontenjanı aşamaz</text>

      <rect class="n-info" x="20" y="40" width="200" height="64" rx="6" />
      <text class="t-sm t-b t-on-info" x="120" y="60">1. Doğum: yapıcı</text>
      <text class="t-xs t-on-info" x="120" y="84">kontenjan ≤ 0 ise reddet</text>

      <rect class="n-info" x="20" y="176" width="200" height="64" rx="6" />
      <text class="t-sm t-b t-on-info" x="120" y="196">2. Değişim: Kaydet()</text>
      <text class="t-xs t-on-info" x="120" y="220">ders doluysa reddet</text>

      <rect class="n-accent" x="500" y="40" width="200" height="64" rx="6" />
      <text class="t-sm t-b t-on-accent" x="600" y="60">3. Gizlilik</text>
      <text class="t-xs t-mono t-on-accent" x="600" y="84">private _ogrenciler</text>

      <rect class="n-danger" x="500" y="176" width="200" height="64" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="600" y="196">ders._ogrenciler.Add(...)</text>
      <text class="t-xs t-on-danger" x="600" y="220">✗ CS0122: erişilemez</text>

      <path class="l-accent" d="M220 72 H240 V110 H256" marker-end="url(#opd4-ah)" />
      <path class="l-accent" d="M220 208 H240 V170 H256" marker-end="url(#opd4-ah)" />
      <path class="l l-thin" d="M500 72 H480 V110 H460" />
      <path class="l-danger l-dash" d="M500 208 H476 V176" marker-end="url(#opd4-ahd)" />
    </svg>
  </DiagramFrame>
</template>
