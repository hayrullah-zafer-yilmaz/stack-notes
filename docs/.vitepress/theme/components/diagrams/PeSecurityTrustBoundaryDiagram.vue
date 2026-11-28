<template>
  <DiagramFrame caption="Güven sınırları. Model, farklı güven düzeyindeki üç kaynaktan gelen metni tek bir bağlamda okur ve onları kendi başına ayıramaz. Bu yüzden asıl sınır modelin çıkışına, sıradan kodla yazılmış araç kapısına konur. Kapı her araç çağrısını izin listesine, kullanıcının yetkisine ve bağlamda güvenilmez metin olup olmadığına göre denetler; riskli araçlar için insan onayı ister.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="peh10-title peh10-desc">
      <title id="peh10-title">Güven sınırları ve araç kapısı</title>
      <desc id="peh10-desc">Solda üç kaynak: güvenilir sistem prompt'u ve kod, kimliği doğrulanmış kullanıcı, güvenilmez web, e-posta ve belgeler. Üçü de ortadaki modele bağlanır. Modelden sonra kesikli bir güven sınırı çizgisi ve sıradan kodla yazılmış araç kapısı gelir. Kapının sağında üç araç vardır: veri okuma düşük risk, e-posta gönderme orta risk, ödeme yüksek risk.</desc>
      <defs>
        <marker id="peh10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="peh10-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-tip" x="20" y="40" width="200" height="64" rx="6" />
      <text class="t-sm t-b t-on-tip" x="120" y="62">Güvenilir</text>
      <text class="t-xs t-on-tip" x="120" y="84">sistem prompt'u, uygulama kodu</text>

      <rect class="n-info" x="20" y="118" width="200" height="64" rx="6" />
      <text class="t-sm t-b t-on-info" x="120" y="140">Kullanıcı</text>
      <text class="t-xs t-on-info" x="120" y="162">doğrulanmış ama denetlenir</text>

      <rect class="n-danger" x="20" y="196" width="200" height="64" rx="6" />
      <text class="t-sm t-b t-on-danger" x="120" y="218">Güvenilmez</text>
      <text class="t-xs t-on-danger" x="120" y="240">web, e-posta, belgeler</text>

      <path class="l" d="M220 72 H250 V140 H278" marker-end="url(#peh10-ah)" />
      <path class="l" d="M220 150 H278" marker-end="url(#peh10-ah)" />
      <path class="l-danger" d="M220 228 H250 V160 H278" marker-end="url(#peh10-ahd)" />

      <rect class="n-accent" x="280" y="112" width="140" height="76" rx="6" />
      <text class="t-b t-on-accent" x="350" y="134">Model</text>
      <text class="t-xs t-on-accent" x="350" y="156">hepsini tek metin</text>
      <text class="t-xs t-on-accent" x="350" y="172">olarak okur</text>

      <path class="l" d="M420 150 H478" marker-end="url(#peh10-ah)" />

      <path class="l-danger l-dash" d="M450 30 V280" />
      <text class="t-xs t-danger" x="450" y="20">güven sınırı</text>

      <rect class="n-strong" x="480" y="112" width="110" height="76" rx="6" />
      <text class="t-sm t-b" x="535" y="134">Araç kapısı</text>
      <text class="t-xs" x="535" y="156">kod denetler,</text>
      <text class="t-xs" x="535" y="172">gerekirse sorar</text>

      <path class="l" d="M590 150 H604 V82 H618" marker-end="url(#peh10-ah)" />
      <path class="l" d="M590 150 H618" marker-end="url(#peh10-ah)" />
      <path class="l" d="M590 150 H604 V218 H618" marker-end="url(#peh10-ah)" />

      <rect class="n" x="620" y="60" width="80" height="44" rx="6" />
      <text class="t-xs" x="660" y="82">veri okuma</text>
      <rect class="n-warn" x="620" y="128" width="80" height="44" rx="6" />
      <text class="t-xs t-on-warn" x="660" y="150">e-posta</text>
      <rect class="n-danger" x="620" y="196" width="80" height="44" rx="6" />
      <text class="t-xs t-on-danger" x="660" y="218">ödeme</text>
    </svg>
  </DiagramFrame>
</template>
