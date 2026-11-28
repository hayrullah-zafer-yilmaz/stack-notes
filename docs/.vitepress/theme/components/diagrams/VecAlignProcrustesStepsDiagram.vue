<template>
  <DiagramFrame caption="Sözlükle hizalamanın dört adımı. Karşılığı bilinen birkaç çiftten dik bir dönüşüm öğrenilir, kaynak sözcüğün vektörüne uygulanır ve hedef uzayda en yakın komşu aranır. Başarı, dönüşümü öğrenirken kullanılmayan test çiftleriyle ölçülür.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="vcd15-title vcd15-desc">
      <title id="vcd15-title">Procrustes ile sözlüklü hizalamanın adımları</title>
      <desc id="vcd15-desc">Soldan sağa dört kutu. Birinci: tohum sözlük, kedi cat, elma apple, araba car, armut pear. İkinci: dönüşümü öğren, Procrustes, W eşittir U çarpı V devrik; iki boyutta tek bir açı. Üçüncü: uygula, W çarpı vektör muz. Dördüncü: hedef uzayda en yakın komşu, banana. Altta bir şerit: test çiftleri köpek, at, muz, otobüs ve tren dönüşümün görmediği çiftlerdir; precision@1 5 üzerinden 5.</desc>
      <defs>
        <marker id="vcd15-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="20" width="150" height="130" rx="8" />
      <text class="t-xs t-muted" x="95" y="38">1</text>
      <text class="t-sm t-b" x="95" y="56">Tohum sözlük</text>
      <text class="t-xs t-mono" x="95" y="80">kedi → cat</text>
      <text class="t-xs t-mono" x="95" y="96">elma → apple</text>
      <text class="t-xs t-mono" x="95" y="112">araba → car</text>
      <text class="t-xs t-mono" x="95" y="128">armut → pear</text>
      <path class="l" d="M170 85 H194" marker-end="url(#vcd15-ah)" />

      <rect class="n-accent" x="200" y="20" width="150" height="130" rx="8" />
      <text class="t-xs t-on-accent" x="275" y="38">2</text>
      <text class="t-sm t-b t-on-accent" x="275" y="56">Dönüşümü öğren</text>
      <text class="t-xs t-on-accent" x="275" y="80">dik Procrustes</text>
      <text class="t-xs t-mono t-on-accent" x="275" y="100">W = U × Vᵀ</text>
      <text class="t-xs t-on-accent" x="275" y="122">2 boyutta: tek açı</text>
      <text class="t-xs t-mono t-on-accent" x="275" y="138">60,4°</text>
      <path class="l" d="M350 85 H374" marker-end="url(#vcd15-ah)" />

      <rect class="n" x="380" y="20" width="150" height="130" rx="8" />
      <text class="t-xs t-muted" x="455" y="38">3</text>
      <text class="t-sm t-b" x="455" y="56">Uygula</text>
      <text class="t-xs t-mono" x="455" y="88">W × vektör(muz)</text>
      <text class="t-xs t-muted" x="455" y="114">Türkçe vektör artık</text>
      <text class="t-xs t-muted" x="455" y="130">İngilizce uzayda</text>
      <path class="l" d="M530 85 H554" marker-end="url(#vcd15-ah)" />

      <rect class="n-tip" x="560" y="20" width="140" height="130" rx="8" />
      <text class="t-xs t-on-tip" x="630" y="38">4</text>
      <text class="t-sm t-b t-on-tip" x="630" y="56">En yakın komşu</text>
      <text class="t-xs t-on-tip" x="630" y="80">hedef uzayda ara</text>
      <text class="t-lg t-mono t-on-tip" x="630" y="112">banana</text>

      <rect class="n-warn" x="20" y="172" width="680" height="52" rx="8" />
      <text class="t-xs t-b t-on-warn" x="360" y="190">Ölçüm: dönüşümün görmediği test çiftleriyle</text>
      <text class="t-xs t-on-warn" x="360" y="208">köpek, at, muz, otobüs, tren → precision@1 = 5/5 (hizalamadan önce 0/5)</text>
    </svg>
  </DiagramFrame>
</template>
