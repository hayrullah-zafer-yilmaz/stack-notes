<template>
  <DiagramFrame caption="HyDE'nin adımları. Dil modeli sorudan N varsayımsal belge yazar; belgeler gerçek belgeleri kodlayan aynı kodlayıcıyla vektöre çevrilir ve ortalanır (soru vektörü de ortalamaya katılabilir). Bu vektörle gerçek indekste arama yapılır. Bağlama yalnızca getirilen gerçek parçalar girer; varsayımsal belgeler aramadan sonra atılır.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="r08c-title r08c-desc">
      <title id="r08c-title">HyDE akışı</title>
      <desc id="r08c-desc">Üst sırada soldan sağa: sorgu, cevap pasajı yazan dil modeli, N tane varsayımsal belge ve bu belgeleri vektöre çevirip ortalayan belge kodlayıcı. Kodlayıcıdan aşağı inen ok gerçek indekste aramaya gider. Alt sırada sağdan sola: gerçek indekste arama, getirilen gerçek parçalar ve bağlam ile cevap üretimi. Varsayımsal belgelerden bağlam kutusuna doğru inen kesikli kırmızı çizgi, kutunun önünde bir çarpıyla biter: varsayımsal belgeler bağlama girmez.</desc>
      <defs>
        <marker id="r08c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="30" width="120" height="70" rx="8" />
      <text class="t-sm t-b" x="80" y="56">Sorgu</text>
      <text class="t-xs t-muted" x="80" y="76">kısa, konuşma dili</text>

      <path class="l" d="M140 65 H162" marker-end="url(#r08c-ah)" />

      <rect class="n-info" x="166" y="30" width="150" height="70" rx="8" />
      <text class="t-sm t-b t-on-info" x="241" y="56">Dil modeli</text>
      <text class="t-xs t-on-info" x="241" y="76">cevap pasajı yaz</text>

      <path class="l" d="M316 65 H338" marker-end="url(#r08c-ah)" />

      <rect class="n-warn" x="342" y="30" width="170" height="70" rx="8" />
      <text class="t-sm t-b t-on-warn" x="427" y="56">Varsayımsal belgeler</text>
      <text class="t-xs t-on-warn" x="427" y="76">N tane, uydurma olabilir</text>

      <path class="l" d="M512 65 H534" marker-end="url(#r08c-ah)" />

      <rect class="n-info" x="538" y="30" width="162" height="70" rx="8" />
      <text class="t-sm t-b t-on-info" x="619" y="50">Belge kodlayıcı</text>
      <text class="t-xs t-on-info" x="619" y="68">N vektörün ortalaması</text>
      <text class="t-xs t-on-info" x="619" y="85">(+ sorgu vektörü)</text>

      <path class="l" d="M619 100 V166" marker-end="url(#r08c-ah)" />

      <rect class="n-accent" x="538" y="170" width="162" height="70" rx="8" />
      <text class="t-sm t-b t-on-accent" x="619" y="196">Gerçek indekste ara</text>
      <text class="t-xs t-on-accent" x="619" y="216">en yakın k parça</text>

      <path class="l" d="M538 205 H476" marker-end="url(#r08c-ah)" />

      <rect class="n-tip" x="342" y="170" width="130" height="70" rx="8" />
      <text class="t-sm t-b t-on-tip" x="407" y="196">Gerçek parçalar</text>
      <text class="t-xs t-on-tip" x="407" y="216">indeksten gelen</text>

      <path class="l" d="M342 205 H276" marker-end="url(#r08c-ah)" />

      <rect class="n" x="110" y="170" width="162" height="70" rx="8" />
      <text class="t-sm t-b" x="191" y="196">Bağlam + LLM</text>
      <text class="t-xs t-muted" x="191" y="216">cevap gerçek parçalardan</text>

      <path class="l-danger l-dash" d="M400 100 V140 H230 V154" />
      <path class="l-danger" d="M223 155 L237 169 M237 155 L223 169" />
      <text class="t-xs t-b t-danger" x="315" y="130">bağlama girmez</text>
      <text class="t-xs t-muted" x="360" y="262">Varsayımsal belge yalnızca arama vektörünü üretir; cevaba kaynak olmaz.</text>
    </svg>
  </DiagramFrame>
</template>
