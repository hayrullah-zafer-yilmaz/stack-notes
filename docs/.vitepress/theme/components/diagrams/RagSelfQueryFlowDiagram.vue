<template>
  <DiagramFrame caption="Kendi sorgusunu kuran getirmede güvenli akış. Modelin çıktısı doğrudan vektör deposuna gitmez: önce kod, her koşulun alanını, operatörünü, türünü ve değerini şemaya göre doğrular; geçemeyen koşullar atılır ve kaydedilir. Yetki koşulu modelden değil, kullanıcının oturumundan gelir ve doğrulanmış koşullara VE ile eklenir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r08h-title r08h-desc">
      <title id="r08h-title">Modelin filtresinden filtreli aramaya</title>
      <desc id="r08h-desc">Üst sırada soldan sağa: soru, şemayı bilen dil modeli, modelin sorgu ve filtre çıktısı ve kodla doğrulama. Doğrulamadan aşağı inen ok filtreli vektör aramasına gider. Solda oturum kutusu, kullanıcının gruplarından bir yetki koşulunu aynı aramaya gönderir. Doğrulamadan sola inen kesikli bir ok reddedilen koşulların kaydına gider. Filtreli aramanın çıktısı parçalardır.</desc>
      <defs>
        <marker id="r08h-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="40" width="100" height="60" rx="8" />
      <text class="t-sm t-b" x="70" y="70">Soru</text>

      <path class="l" d="M120 70 H136" marker-end="url(#r08h-ah)" />

      <rect class="n-info" x="140" y="40" width="130" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="205" y="62">Dil modeli</text>
      <text class="t-xs t-on-info" x="205" y="80">şemayı bilir</text>

      <path class="l" d="M270 70 H286" marker-end="url(#r08h-ah)" />

      <rect class="n-warn" x="290" y="40" width="150" height="60" rx="8" />
      <text class="t-sm t-b t-on-warn" x="365" y="62">Model çıktısı</text>
      <text class="t-xs t-on-warn" x="365" y="80">sorgu + filtre (JSON)</text>

      <path class="l" d="M440 70 H456" marker-end="url(#r08h-ah)" />

      <rect class="n-accent" x="460" y="30" width="240" height="80" rx="8" />
      <text class="t-sm t-b t-on-accent" x="580" y="54">Kodla doğrulama</text>
      <text class="t-xs t-on-accent" x="580" y="74">alan · operatör · tür · değer</text>
      <text class="t-xs t-on-accent" x="580" y="92">yalnızca şemadaki alanlar</text>

      <path class="l" d="M580 110 V176" marker-end="url(#r08h-ah)" />
      <text class="t-xs t-start" x="588" y="142">doğrulanmış koşullar</text>

      <path class="l l-dash" d="M460 100 L232 176" marker-end="url(#r08h-ah)" />
      <rect class="n-ghost" x="40" y="180" width="190" height="50" rx="8" />
      <text class="t-sm t-b" x="135" y="198">Reddedilen koşullar</text>
      <text class="t-xs t-muted" x="135" y="216">atılır ve kaydedilir</text>

      <rect class="n-info" x="270" y="180" width="160" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="350" y="198">Oturum</text>
      <text class="t-xs t-on-info" x="350" y="216">kullanıcının grupları</text>

      <path class="l" d="M430 205 H456" marker-end="url(#r08h-ah)" />
      <text class="t-xs t-b t-info" x="445" y="245">yetki (VE)</text>

      <rect class="n-tip" x="460" y="180" width="240" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="580" y="198">Filtreli vektör araması</text>
      <text class="t-xs t-on-tip" x="580" y="216">sorgu, koşullar ve yetki birlikte</text>

      <path class="l" d="M580 230 V256" marker-end="url(#r08h-ah)" />
      <rect class="n" x="520" y="260" width="120" height="32" rx="6" />
      <text class="t-sm t-b" x="580" y="276">Parçalar</text>
    </svg>
  </DiagramFrame>
</template>
