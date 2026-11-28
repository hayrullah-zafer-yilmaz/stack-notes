<template>
  <DiagramFrame caption="Megatron-LM'in MLP bloğunu iki GPU'ya bölme biçimi. Birinci matris A sütunlara bölündüğü için GeLU her GPU'da yerel olarak uygulanabilir. İkinci matris B satırlara bölündüğü için her GPU kısmi bir Z üretir. İleri geçişte tek bir all-reduce (g) yeterlidir.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="lmo12-title lmo12-desc">
      <title id="lmo12-title">Megatron-LM tarzı MLP tensör paralelliği</title>
      <desc id="lmo12-desc">Solda X girdisi ve f işlemi. Ortada iki GPU şeridi: her birinde X çarpı A'nın bir parçası, GeLU, B'nin bir parçası ve kısmi Z kutusu. Sağda g işlemi kısmi sonuçları toplar ve Z çıktısını verir. Altta f ile g'nin ileri ve geri geçişteki görevleri yazar.</desc>
      <defs>
        <marker id="lmo12-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="98" width="62" height="64" rx="6" />
      <text class="t-b" x="51" y="122">X</text>
      <text class="t-xs" x="51" y="142">girdi</text>
      <rect class="n" x="98" y="98" width="40" height="64" rx="6" />
      <text class="t-b" x="118" y="130">f</text>
      <rect class="n-plain" x="154" y="28" width="418" height="72" rx="8" />
      <text class="t-xs t-b t-muted" x="363" y="40">GPU 0</text>
      <rect class="n-accent" x="166" y="52" width="98" height="38" rx="5" />
      <text class="t-sm t-on-accent" x="215" y="71">X · A1</text>
      <rect class="n" x="278" y="52" width="72" height="38" rx="5" />
      <text class="t-sm" x="314" y="71">GeLU</text>
      <rect class="n-accent" x="364" y="52" width="98" height="38" rx="5" />
      <text class="t-sm t-on-accent" x="413" y="71">· B1</text>
      <rect class="n-ghost" x="476" y="52" width="86" height="38" rx="5" />
      <text class="t-xs" x="519" y="71">kısmi Z1</text>
      <path class="l" d="M264 71 H275" marker-end="url(#lmo12-ah)" />
      <path class="l" d="M350 71 H361" marker-end="url(#lmo12-ah)" />
      <path class="l" d="M462 71 H473" marker-end="url(#lmo12-ah)" />
      <path class="l" d="M138 130 H146 V71 H163" marker-end="url(#lmo12-ah)" />
      <path class="l" d="M562 71 H578 V130 H583" marker-end="url(#lmo12-ah)" />

      <rect class="n-plain" x="154" y="160" width="418" height="72" rx="8" />
      <text class="t-xs t-b t-muted" x="363" y="172">GPU 1</text>
      <rect class="n-info" x="166" y="184" width="98" height="38" rx="5" />
      <text class="t-sm t-on-info" x="215" y="203">X · A2</text>
      <rect class="n" x="278" y="184" width="72" height="38" rx="5" />
      <text class="t-sm" x="314" y="203">GeLU</text>
      <rect class="n-info" x="364" y="184" width="98" height="38" rx="5" />
      <text class="t-sm t-on-info" x="413" y="203">· B2</text>
      <rect class="n-ghost" x="476" y="184" width="86" height="38" rx="5" />
      <text class="t-xs" x="519" y="203">kısmi Z2</text>
      <path class="l" d="M264 203 H275" marker-end="url(#lmo12-ah)" />
      <path class="l" d="M350 203 H361" marker-end="url(#lmo12-ah)" />
      <path class="l" d="M462 203 H473" marker-end="url(#lmo12-ah)" />
      <path class="l" d="M138 130 H146 V203 H163" marker-end="url(#lmo12-ah)" />
      <path class="l" d="M562 203 H578 V130 H583" marker-end="url(#lmo12-ah)" />

      <rect class="n" x="586" y="98" width="40" height="64" rx="6" />
      <text class="t-b" x="606" y="130">g</text>
      <path class="l" d="M626 130 H637" marker-end="url(#lmo12-ah)" />
      <rect class="n-strong" x="640" y="98" width="60" height="64" rx="6" />
      <text class="t-b" x="670" y="122">Z</text>
      <text class="t-xs" x="670" y="142">çıktı</text>
      <text class="t-xs t-start t-accent" x="166" y="116">A: sütunlara bölünür</text>
      <text class="t-xs t-start t-info" x="364" y="116">B: satırlara bölünür</text>
      <text class="t-xs t-start" x="166" y="144">GeLU her GPU'da yerel</text>
      <text class="t-xs t-start" x="364" y="144">ara sonuç hiç taşınmaz</text>
      <rect class="n-ghost" x="20" y="254" width="680" height="52" rx="8" />
      <text class="t-xs" x="360" y="270">f: ileri geçişte X'i iki GPU'ya olduğu gibi verir; geri geçişte gradyanları all-reduce ile toplar.</text>
      <text class="t-xs" x="360" y="290">g: ileri geçişte kısmi Z'leri all-reduce ile toplar; geri geçişte gradyanı olduğu gibi iki GPU'ya verir.</text>
    </svg>
  </DiagramFrame>
</template>
