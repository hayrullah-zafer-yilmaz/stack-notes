<template>
  <DiagramFrame caption="Bilginin bulunabileceği yerler. Model, ağırlıklarında eğitim verisinden öğrendiği parametrik bilgiyi taşır. Bunun dışındaki her bilgi, bir getirici ya da araç aracılığıyla dış kaynaklardan getirilip bağlama konur: kuruma özel belgeler bir indeksten, güncel ve herkese açık bilgi web aramasından, canlı ve yapılandırılmış veri bir veritabanından ya da API'den, varlıklar arasındaki ilişkiler bir bilgi grafından.">
    <svg viewBox="0 0 720 285" role="img" aria-labelledby="r01l-title r01l-desc">
      <title id="r01l-title">Parametrik bilgi ve dış bilgi kaynakları</title>
      <desc id="r01l-desc">Solda LLM kutusu parametrik bilgiyi temsil eder. Sağda alt alta dört dış kaynak: belge indeksi, web araması, veritabanı ve API'ler, bilgi grafı. Dört kaynaktan ortadaki getirici kutusuna oklar gelir; getiriciden LLM'e bağlam oku gider.</desc>
      <defs>
        <marker id="r01l-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="95" width="150" height="90" rx="10" />
      <text class="t-lg t-on-accent" x="95" y="122">LLM</text>
      <text class="t-xs t-on-accent" x="95" y="146">parametrik bilgi</text>
      <text class="t-xs t-on-accent" x="95" y="162">kesim tarihine kadar</text>
      <text class="t-xs t-b t-accent" x="95" y="206">modelin içinde</text>

      <path class="l" d="M220 140 H174" marker-end="url(#r01l-ah)" />
      <text class="t-xs t-b" x="197" y="128">bağlam</text>

      <rect class="n-info" x="222" y="105" width="130" height="70" rx="8" />
      <text class="t-sm t-b t-on-info" x="287" y="132">Getirici</text>
      <text class="t-xs t-on-info" x="287" y="150">ya da araç</text>

      <path class="l l-thin" d="M400 45 L356 128" marker-end="url(#r01l-ah)" />
      <path class="l l-thin" d="M400 110 L356 136" marker-end="url(#r01l-ah)" />
      <path class="l l-thin" d="M400 175 L356 146" marker-end="url(#r01l-ah)" />
      <path class="l l-thin" d="M400 240 L356 154" marker-end="url(#r01l-ah)" />

      <rect class="n" x="400" y="20" width="310" height="50" rx="8" />
      <text class="t-sm t-b" x="555" y="38">Belge indeksi</text>
      <text class="t-xs t-muted" x="555" y="56">politikalar, el kitapları, destek kayıtları</text>

      <rect class="n" x="400" y="85" width="310" height="50" rx="8" />
      <text class="t-sm t-b" x="555" y="103">Web araması</text>
      <text class="t-xs t-muted" x="555" y="121">haberler, herkese açık sayfalar</text>

      <rect class="n" x="400" y="150" width="310" height="50" rx="8" />
      <text class="t-sm t-b" x="555" y="168">Veritabanı ve API'ler</text>
      <text class="t-xs t-muted" x="555" y="186">bakiye, stok, sipariş: yapılandırılmış veri</text>

      <rect class="n" x="400" y="215" width="310" height="50" rx="8" />
      <text class="t-sm t-b" x="555" y="233">Bilgi grafı</text>
      <text class="t-xs t-muted" x="555" y="251">varlıklar ve aralarındaki ilişkiler</text>

      <text class="t-xs t-b t-info" x="555" y="279">modelin dışında: parametrik olmayan bilgi</text>
    </svg>
  </DiagramFrame>
</template>
