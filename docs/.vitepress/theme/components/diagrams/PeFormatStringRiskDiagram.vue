<template>
  <DiagramFrame caption="Şablonun kendisini bir kullanıcı yazabiliyorsa, hangi biçimlendirme aracını kullandığınız önem kazanır. str.format alan adlarındaki noktaları izleyerek nesnenin özelliklerine iner; nesneden bir gizli değere giden bir yol varsa o değer metne yazılır. string.Template ise yalnızca sizin verdiğiniz adları tanır ve noktadan sonrasını düz metin sayar.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="peb12-title peb12-desc">
      <title id="peb12-title">Kullanıcının yazdığı şablon: str.format ile string.Template</title>
      <desc id="peb12-desc">İki satır. Üst satırda kırmızı: kullanıcının yazdığı str.format şablonu müşteri nesnesinden ayarlara, oradan API anahtarına iner ve anahtar metne yazılır. Alt satırda yeşil: aynı yolu deneyen Template şablonunda yalnızca ad değişkeni doldurulur, geri kalan yer tutucu düz metin olarak kalır.</desc>
      <defs>
        <marker id="peb12-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="22">str.format</text>
      <rect class="n" x="20" y="36" width="230" height="64" rx="6" />
      <text class="t-xs t-muted" x="135" y="52">kullanıcının şablonu</text>
      <text class="t-xs t-mono" x="135" y="74">{musteri.ayarlar</text>
      <text class="t-xs t-mono" x="135" y="90">.api_anahtari}</text>

      <path class="l" d="M250 68 H276" marker-end="url(#peb12-ah)" />
      <rect class="n-strong" x="280" y="36" width="200" height="64" rx="6" />
      <text class="t-xs t-muted" x="380" y="52">özelliklere iner</text>
      <text class="t-xs t-mono" x="380" y="74">musteri → ayarlar</text>
      <text class="t-xs t-mono" x="380" y="90">→ api_anahtari</text>

      <path class="l" d="M480 68 H506" marker-end="url(#peb12-ah)" />
      <rect class="n-danger" x="510" y="36" width="190" height="64" rx="6" />
      <text class="t-sm t-b t-on-danger" x="605" y="56">Gizli değer sızar</text>
      <text class="t-xs t-mono t-on-danger" x="605" y="80">sk-ornek-gizli-anahtar</text>

      <text class="t-sm t-b t-start" x="20" y="142">string.Template</text>
      <rect class="n" x="20" y="156" width="230" height="64" rx="6" />
      <text class="t-xs t-muted" x="135" y="172">kullanıcının şablonu</text>
      <text class="t-xs t-mono" x="135" y="194">Merhaba $ad!</text>
      <text class="t-xs t-mono" x="135" y="210">$musteri.ayarlar...</text>

      <path class="l" d="M250 188 H276" marker-end="url(#peb12-ah)" />
      <rect class="n-strong" x="280" y="156" width="200" height="64" rx="6" />
      <text class="t-xs t-muted" x="380" y="172">yalnızca verilen adlar</text>
      <text class="t-xs t-mono" x="380" y="194">ad = "Ayşe"</text>
      <text class="t-xs t-mono" x="380" y="210">başka ad yok</text>

      <path class="l" d="M480 188 H506" marker-end="url(#peb12-ah)" />
      <rect class="n-tip" x="510" y="156" width="190" height="64" rx="6" />
      <text class="t-sm t-b t-on-tip" x="605" y="176">Sızıntı yok</text>
      <text class="t-xs t-mono t-on-tip" x="605" y="196">Merhaba Ayşe!</text>
      <text class="t-xs t-mono t-on-tip" x="605" y="212">$musteri.ayarlar...</text>
    </svg>
  </DiagramFrame>
</template>
