<template>
  <DiagramFrame caption="Temel model fikri: farklı türden çok büyük bir veriyle bir kez, pahalı bir eğitim yapılır. Ortaya çıkan model, ince ayar ya da prompt ile pek çok farklı işe ucuza uyarlanır. Aynı merkez her uygulamaya güç verir, ama merkezdeki bir kusur da hepsine geçer.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="lma4-title lma4-desc">
      <title id="lma4-title">Bir temel modelden birçok uygulamaya</title>
      <desc id="lma4-desc">Solda dört veri türü: metin, kod, görüntü, ses. Ortada temel model kutusu, altında bir kez ve pahalı eğitildiği notu. Sağda beş uyarlama: sohbet asistanı, kod tamamlama, çeviri, belge özetleme, görsel soru-cevap. Altta kırmızı bir not: merkezdeki kusur bütün uyarlamalara geçer.</desc>
      <defs>
        <marker id="lma4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lma4-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="80" y="22">geniş veri</text>
      <rect class="n" x="20" y="36" width="120" height="36" rx="6" />
      <text class="t-sm" x="80" y="54">Metin</text>
      <rect class="n" x="20" y="82" width="120" height="36" rx="6" />
      <text class="t-sm" x="80" y="100">Kod</text>
      <rect class="n" x="20" y="128" width="120" height="36" rx="6" />
      <text class="t-sm" x="80" y="146">Görüntü</text>
      <rect class="n" x="20" y="174" width="120" height="36" rx="6" />
      <text class="t-sm" x="80" y="192">Ses</text>

      <path class="l" d="M140 54 H170 V192 H140" />
      <path class="l" d="M140 100 H170" />
      <path class="l" d="M140 146 H170" />
      <path class="l" d="M170 123 H206" marker-end="url(#lma4-ah)" />

      <rect class="n-accent" x="210" y="78" width="200" height="90" rx="8" />
      <text class="t-lg t-on-accent" x="310" y="106">Temel model</text>
      <text class="t-xs t-on-accent" x="310" y="130">bir kez eğitilir</text>
      <text class="t-xs t-on-accent" x="310" y="148">pahalı: aylar, binlerce GPU</text>

      <path class="l-accent" d="M410 123 H450" />
      <path class="l-accent" d="M450 54 V192" />
      <path class="l-accent" d="M450 54 H496" marker-end="url(#lma4-ah-accent)" />
      <path class="l-accent" d="M450 89 H496" marker-end="url(#lma4-ah-accent)" />
      <path class="l-accent" d="M450 123 H496" marker-end="url(#lma4-ah-accent)" />
      <path class="l-accent" d="M450 157 H496" marker-end="url(#lma4-ah-accent)" />
      <path class="l-accent" d="M450 192 H496" marker-end="url(#lma4-ah-accent)" />
      <text class="t-xs t-muted" x="590" y="22">ucuz uyarlama: ince ayar, prompt</text>

      <rect class="n" x="500" y="38" width="200" height="30" rx="6" />
      <text class="t-sm" x="600" y="54">Sohbet asistanı</text>
      <rect class="n" x="500" y="73" width="200" height="30" rx="6" />
      <text class="t-sm" x="600" y="89">Kod tamamlama</text>
      <rect class="n" x="500" y="108" width="200" height="30" rx="6" />
      <text class="t-sm" x="600" y="124">Çeviri</text>
      <rect class="n" x="500" y="142" width="200" height="30" rx="6" />
      <text class="t-sm" x="600" y="158">Belge özetleme</text>
      <rect class="n" x="500" y="177" width="200" height="30" rx="6" />
      <text class="t-sm" x="600" y="193">Görsel soru-cevap</text>

      <rect class="n-danger" x="120" y="240" width="480" height="70" rx="8" />
      <text class="t-b t-on-danger" x="360" y="262">Homojenleşme</text>
      <text class="t-xs t-on-danger" x="360" y="282">Hepsi aynı merkeze dayandığı için temel modeldeki bir hata,</text>
      <text class="t-xs t-on-danger" x="360" y="298">önyargı ya da güvenlik açığı bütün uyarlamalara miras kalır.</text>
    </svg>
  </DiagramFrame>
</template>
