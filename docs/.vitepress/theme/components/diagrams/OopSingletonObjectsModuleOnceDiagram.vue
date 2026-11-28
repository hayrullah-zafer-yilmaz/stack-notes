<template>
  <DiagramFrame caption="Bir ES modülü bir kez değerlendirilir. ana.mjs iki modülü içe aktarır; ikisi de ayarlar.mjs'i içe aktarır. Motor ayarlar.mjs'i yalnızca bir kez çalıştırır ve onun dışa aktardığı nesne iki modül arasında paylaşılır. Adresine sorgu eklenmiş ayarlar.mjs?surum=2 ise ayrı bir modül sayılır ve ayrı bir nesne üretir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="c415a-title c415a-desc">
      <title id="c415a-title">Modül grafiğinde tek kez değerlendirilen modül</title>
      <desc id="c415a-desc">Solda ana.mjs kutusu var. Ondan çıkan iki ok sepet.mjs ve profil.mjs kutularına gidiyor. Bu iki kutudan çıkan oklar aynı ayarlar.mjs kutusunda birleşiyor; kutunun altında bir kez değerlendirilir yazıyor. ayarlar.mjs'ten çıkan ok, dil ve tema alanları olan tek bir nesneye gidiyor. Altta kesik çizgili ayarlar.mjs?surum=2 kutusu ayrı bir ikinci nesneyi gösteriyor.</desc>
      <defs>
        <marker id="c415a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c415a-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="100" width="110" height="40" rx="6" />
      <text class="t-xs t-mono" x="75" y="124">ana.mjs</text>

      <rect class="n" x="190" y="40" width="120" height="40" rx="6" />
      <text class="t-xs t-mono" x="250" y="64">sepet.mjs</text>
      <rect class="n" x="190" y="160" width="120" height="40" rx="6" />
      <text class="t-xs t-mono" x="250" y="184">profil.mjs</text>

      <path class="l" d="M130 112 C160 112 160 60 188 60" marker-end="url(#c415a-ah)" />
      <path class="l" d="M130 128 C160 128 160 180 188 180" marker-end="url(#c415a-ah)" />

      <rect class="n-accent" x="362" y="96" width="156" height="48" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="440" y="116">ayarlar.mjs</text>
      <text class="t-xs t-on-accent" x="440" y="134">bir kez değerlendirilir</text>

      <path class="l" d="M310 60 C336 60 336 110 360 110" marker-end="url(#c415a-ah)" />
      <path class="l" d="M310 180 C336 180 336 130 360 130" marker-end="url(#c415a-ah)" />
      <text class="t-xs t-muted" x="250" y="118">import</text>

      <rect class="n-tip" x="570" y="90" width="135" height="60" rx="6" />
      <text class="t-xs t-b t-on-tip" x="637" y="112">tek nesne</text>
      <text class="t-xs t-mono t-on-tip" x="637" y="132">{ dil, tema }</text>
      <path class="l-accent" d="M518 120 H568" marker-end="url(#c415a-aha)" />

      <rect class="n-ghost l-dash" x="362" y="220" width="156" height="40" rx="6" />
      <text class="t-xs t-mono" x="440" y="244">ayarlar.mjs?surum=2</text>
      <rect class="n-ghost l-dash" x="570" y="220" width="135" height="40" rx="6" />
      <text class="t-xs" x="637" y="244">ikinci nesne</text>
      <path class="l l-dash" d="M518 240 H568" marker-end="url(#c415a-ah)" />

      <text class="t-xs t-muted t-start" x="20" y="244">Farklı adres, farklı modül:</text>
      <text class="t-xs t-muted t-start" x="20" y="262">önbellek anahtarı çözümlenmiş adrestir.</text>
    </svg>
  </DiagramFrame>
</template>
