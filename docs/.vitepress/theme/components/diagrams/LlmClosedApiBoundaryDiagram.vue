<template>
  <DiagramFrame caption="Kapalı ağırlıklı bir modeli kullanmak, sağlayıcının sunucusuna istek göndermektir. İsteminiz ve içindeki veriler sağlayıcıya gider; geri cevap ve kullanılan token sayısı döner. Ağırlıklar hiçbir zaman elinize geçmez. Sağlayıcı fiyatı, bağlam sınırını ve kullanım koşullarını açıklar; parametre sayısı, mimari ve eğitim verisi ise çoğu zaman açıklanmaz.">
    <svg viewBox="0 0 720 262" role="img" aria-labelledby="lmb5-title lmb5-desc">
      <title id="lmb5-title">Kapalı ağırlıklı bir modelin API sınırı</title>
      <desc id="lmb5-desc">Solda uygulamanız. Sağa doğru istem ve veri oku, geriye cevap ve token sayısı oku. Sağda sağlayıcının altyapısı: içinde indirilemeyen model ağırlıkları, açıklanan bilgiler (fiyat, bağlam sınırı, model kartı, kullanım koşulları) ve çoğu zaman gizli kalan bilgiler (parametre sayısı, mimari, eğitim verisi).</desc>
      <defs>
        <marker id="lmb5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmb5-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="90" width="150" height="70" rx="6" />
      <text class="t-b t-on-accent" x="95" y="114">Uygulamanız</text>
      <text class="t-xs t-on-accent" x="95" y="136">API anahtarı ile</text>

      <path class="l-accent" d="M170 110 H297" marker-end="url(#lmb5-ah-accent)" />
      <text class="t-xs t-accent" x="235" y="98">istem + veriniz</text>
      <path class="l" d="M301 142 H174" marker-end="url(#lmb5-ah)" />
      <text class="t-xs t-muted" x="237" y="158">cevap + token sayısı</text>

      <rect class="n-ghost" x="305" y="30" width="395" height="190" rx="10" />
      <text class="t-sm t-b" x="502" y="48">Sağlayıcının altyapısı</text>

      <rect class="n-strong" x="325" y="64" width="355" height="50" rx="6" />
      <text class="t-b" x="502" y="82">Model ağırlıkları</text>
      <text class="t-xs t-muted" x="502" y="101">indirilemez, incelenemez</text>

      <rect class="n" x="325" y="126" width="170" height="80" rx="6" />
      <text class="t-b" x="410" y="144">Açıklanan</text>
      <text class="t-xs" x="410" y="164">fiyat, bağlam sınırı</text>
      <text class="t-xs" x="410" y="180">model kartı, sürüm</text>
      <text class="t-xs" x="410" y="196">kullanım koşulları</text>

      <rect class="n-warn" x="510" y="126" width="170" height="80" rx="6" />
      <text class="t-b t-on-warn" x="595" y="144">Çoğu zaman gizli</text>
      <text class="t-xs t-on-warn" x="595" y="164">parametre sayısı</text>
      <text class="t-xs t-on-warn" x="595" y="180">mimari ayrıntıları</text>
      <text class="t-xs t-on-warn" x="595" y="196">eğitim verisi</text>

      <text class="t-xs t-muted" x="360" y="244">Model, sağlayıcının belirlediği koşullarla ve sağlayıcının belirlediği süre boyunca kullanılır.</text>
    </svg>
  </DiagramFrame>
</template>
