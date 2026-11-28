<template>
  <DiagramFrame caption="Modelin seçtiği bir araç çağrısı çalıştırılmadan önce dört kapıdan geçer: araç izin listesinde mi, argümanlar geçerli JSON mu, şemaya uyuyor mu, ve geri alınamaz bir işlemse kullanıcı onayladı mı. Bir kapıda takılan çağrı çalıştırılmaz; nedeni hata sonucu olarak modele geri verilir. Çalıştırma da en az yetkiyle yapılır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="pee14-title pee14-desc">
      <title id="pee14-title">Araç çağrısını çalıştırmadan önceki denetimler</title>
      <desc id="pee14-desc">Soldan sağa beş kutu oklarla bağlıdır: izin listesi, JSON ayrıştırma, şema doğrulama, onay ve en az yetkiyle çalıştırma. İlk dört kutudan aşağı inen kesikli oklar, hata sonucu olarak modele geri ver yazan bir kutuya gider.</desc>
      <defs>
        <marker id="pee14-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="pee14-ah-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-muted t-start" x="20" y="20">modelin çağrısı</text>

      <rect class="n" x="20" y="36" width="120" height="76" rx="6" />
      <text class="t-sm t-b" x="80" y="58">1. İzin listesi</text>
      <text class="t-xs t-muted" x="80" y="80">araç tanımlı mı?</text>

      <rect class="n" x="154" y="36" width="120" height="76" rx="6" />
      <text class="t-sm t-b" x="214" y="58">2. JSON</text>
      <text class="t-xs t-muted" x="214" y="80">argümanlar</text>
      <text class="t-xs t-muted" x="214" y="96">ayrışıyor mu?</text>

      <rect class="n-info" x="288" y="36" width="120" height="76" rx="6" />
      <text class="t-sm t-b t-on-info" x="348" y="58">3. Şema</text>
      <text class="t-xs t-on-info" x="348" y="80">tip, zorunlu,</text>
      <text class="t-xs t-on-info" x="348" y="96">izinli değer</text>

      <rect class="n-warn" x="422" y="36" width="120" height="76" rx="6" />
      <text class="t-sm t-b t-on-warn" x="482" y="58">4. Onay</text>
      <text class="t-xs t-on-warn" x="482" y="80">yan etkili ise</text>
      <text class="t-xs t-on-warn" x="482" y="96">kullanıcıya sor</text>

      <rect class="n-tip" x="556" y="36" width="144" height="76" rx="6" />
      <text class="t-sm t-b t-on-tip" x="628" y="58">5. Çalıştır</text>
      <text class="t-xs t-on-tip" x="628" y="80">en az yetki,</text>
      <text class="t-xs t-on-tip" x="628" y="96">zaman aşımı</text>

      <path class="l" d="M140 74 H152" marker-end="url(#pee14-ah)" />
      <path class="l" d="M274 74 H286" marker-end="url(#pee14-ah)" />
      <path class="l" d="M408 74 H420" marker-end="url(#pee14-ah)" />
      <path class="l" d="M542 74 H554" marker-end="url(#pee14-ah)" />

      <path class="l-warn l-dash" d="M80 112 V170" marker-end="url(#pee14-ah-warn)" />
      <path class="l-warn l-dash" d="M214 112 V170" marker-end="url(#pee14-ah-warn)" />
      <path class="l-warn l-dash" d="M348 112 V170" marker-end="url(#pee14-ah-warn)" />
      <path class="l-warn l-dash" d="M482 112 V170" marker-end="url(#pee14-ah-warn)" />

      <rect class="n-warn" x="20" y="174" width="522" height="56" rx="6" />
      <text class="t-sm t-b t-on-warn" x="281" y="194">Çalıştırmadan reddet: nedeni hata sonucu olarak dönsün</text>
      <text class="t-xs t-on-warn" x="281" y="214">deneme ve tur sayısı sınırlı</text>

      <path class="l" d="M628 112 V170" marker-end="url(#pee14-ah)" />
      <rect class="n-plain" x="556" y="174" width="144" height="56" rx="6" />
      <text class="t-sm t-b" x="628" y="194">Sonuç</text>
      <text class="t-xs t-muted" x="628" y="214">modele geri ver</text>
    </svg>
  </DiagramFrame>
</template>
