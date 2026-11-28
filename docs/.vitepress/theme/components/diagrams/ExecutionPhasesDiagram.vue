<template>
  <DiagramFrame caption="Bir betiğin üç aşaması. Ayrıştırma dosyanın tamamını denetler; bir sözdizimi hatası varsa yürütme hiç başlamaz. Hazırlık, ilk satır çalışmadan önce bildirimler için bağları oluşturur (yukarı taşıma). Yürütme deyimleri yukarıdan aşağıya çalıştırır. Her fonksiyon çağrısında hazırlık ve yürütme o fonksiyon için yeniden yapılır.">
    <svg viewBox="0 0 720 318" role="img" aria-labelledby="f10-title f10-desc">
      <title id="f10-title">Ayrıştırma, hazırlık ve yürütme aşamaları</title>
      <desc id="f10-desc">Soldan sağa üç kutu. Ayrıştırma: dosyanın tamamı okunur, AST kurulur, erken hatalar SyntaxError olarak bildirilir. Hazırlık: function bildirimleri hazır fonksiyonla, var bildirimleri undefined ile oluşturulur; let, const ve class başlatılmamış bırakılır. Yürütme: deyimler yukarıdan aşağıya çalışır, çağrılar gövdeye atlar, çalışma anı hataları fırlatılır. Ayrıştırmadan aşağı doğru kırmızı bir ok, hata durumunda hiçbir satırın çalışmadığını gösterir. Yürütmeden hazırlığa dönen kesikli ok, her fonksiyon çağrısında son iki aşamanın tekrarlandığını gösterir. Altta her aşamanın ECMA-262 adı yazar.</desc>
      <defs>
        <marker id="f10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="f10-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="f10-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="16" width="210" height="150" rx="8" />
      <text class="t-lg t-on-info" x="125" y="38">1. Ayrıştırma</text>
      <text class="t-xs t-on-info" x="125" y="58">(parsing)</text>
      <text class="t-xs t-start t-on-info" x="34" y="86">• dosyanın tamamı okunur</text>
      <text class="t-xs t-start t-on-info" x="34" y="106">• token'lar ve AST kurulur</text>
      <text class="t-xs t-start t-on-info" x="34" y="126">• erken hatalar denetlenir</text>
      <text class="t-xs t-start t-on-info" x="34" y="146">• henüz hiçbir satır çalışmaz</text>

      <path class="l" d="M230 91 H251" marker-end="url(#f10-ah)" />

      <rect class="n-accent" x="255" y="16" width="210" height="150" rx="8" />
      <text class="t-lg t-on-accent" x="360" y="38">2. Hazırlık</text>
      <text class="t-xs t-on-accent" x="360" y="58">(declaration instantiation)</text>
      <text class="t-xs t-start t-on-accent" x="269" y="86">• function → hazır fonksiyon</text>
      <text class="t-xs t-start t-on-accent" x="269" y="106">• var → undefined</text>
      <text class="t-xs t-start t-on-accent" x="269" y="126">• let, const, class →</text>
      <text class="t-xs t-start t-on-accent" x="281" y="144">başlatılmamış (TDZ)</text>

      <path class="l" d="M465 91 H486" marker-end="url(#f10-ah)" />

      <rect class="n-tip" x="490" y="16" width="210" height="150" rx="8" />
      <text class="t-lg t-on-tip" x="595" y="38">3. Yürütme</text>
      <text class="t-xs t-on-tip" x="595" y="58">(evaluation)</text>
      <text class="t-xs t-start t-on-tip" x="504" y="86">• deyimler yukarıdan aşağıya</text>
      <text class="t-xs t-start t-on-tip" x="504" y="106">• atamalar değer verir</text>
      <text class="t-xs t-start t-on-tip" x="504" y="126">• çağrılar gövdeye atlar</text>
      <text class="t-xs t-start t-on-tip" x="504" y="146">• çalışma anı hataları</text>

      <path class="l-danger" d="M125 166 V214" marker-end="url(#f10-ah-danger)" />
      <rect class="n-danger" x="20" y="218" width="210" height="44" rx="6" />
      <text class="t-sm t-b t-on-danger" x="125" y="233">SyntaxError</text>
      <text class="t-xs t-on-danger" x="125" y="250">hiçbir satır çalışmaz</text>

      <path class="l-accent l-dash" d="M595 166 V196 H360 V170" marker-end="url(#f10-ah-accent)" />
      <text class="t-xs t-accent" x="478" y="210">her fonksiyon çağrısında 2 ve 3 tekrarlanır</text>

      <text class="t-xs t-muted t-end" x="700" y="266">ECMA-262'deki adları</text>
      <path class="l-axis l-thin" d="M20 276 H700" />
      <text class="t-xs t-mono t-muted" x="125" y="292">ParseScript</text>
      <text class="t-xs t-mono t-muted" x="125" y="308">ParseModule</text>
      <text class="t-xs t-mono t-muted" x="360" y="292">GlobalDeclarationInstantiation</text>
      <text class="t-xs t-mono t-muted" x="360" y="308">FunctionDeclarationInstantiation</text>
      <text class="t-xs t-mono t-muted" x="595" y="292">ScriptEvaluation</text>
    </svg>
  </DiagramFrame>
</template>
