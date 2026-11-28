<template>
  <DiagramFrame caption="Kodlayıcı-kod çözücü modelde iş ikiye bölünür. Kodlayıcı girdinin tamamını bir kez okur ve her girdi token'ı için bir vektör bırakır (bellek). Kod çözücü çıktıyı token token yazar: kendi yazdıklarına maskeli öz-dikkatle, girdiye ise çapraz dikkatle bakar. Örnek, Türkçe bir cümlenin İngilizceye çevrilmesinin ortasından alınmıştır.">
    <svg viewBox="0 0 720 396" role="img" aria-labelledby="lmj8-title lmj8-desc">
      <title id="lmj8-title">Kodlayıcı-kod çözücü modelin veri akışı</title>
      <desc id="lmj8-desc">Solda kodlayıcı: girdi Ali okula gitti, çift yönlü öz-dikkat ve ileri beslemeli ağdan oluşan N blok, en altta kodlayıcı çıktısı yani bellek. Sağda kod çözücü: şu ana kadar yazılan token'lar, maskeli öz-dikkat, çapraz dikkat ve ileri beslemeli ağdan oluşan N blok, en altta sonraki token to. Bellekten çapraz dikkate bir ok gider.</desc>
      <defs>
        <marker id="lmj8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmj8-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="161" y="18">Kodlayıcı: girdiyi bir kez okur</text>
      <text class="t-b" x="526" y="18">Kod çözücü: çıktıyı token token yazar</text>

      <rect class="n" x="46" y="34" width="230" height="44" rx="6" />
      <text class="t-xs t-muted" x="161" y="48">girdi</text>
      <text class="t-sm t-b" x="161" y="65">Ali okula gitti</text>

      <rect class="n" x="411" y="34" width="230" height="44" rx="6" />
      <text class="t-xs t-muted" x="526" y="48">şu ana kadar yazılan</text>
      <text class="t-sm t-b t-mono" x="526" y="65">&lt;s&gt; Ali went</text>

      <rect class="n-ghost" x="40" y="96" width="280" height="160" rx="8" />
      <path class="l" d="M161 78 V108" marker-end="url(#lmj8-ah)" />
      <rect class="n-info" x="56" y="112" width="210" height="56" rx="6" />
      <text class="t-b t-on-info" x="161" y="131">Öz-dikkat: çift yönlü</text>
      <text class="t-xs t-on-info" x="161" y="151">her token hepsine bakar</text>
      <path class="l" d="M161 168 V180" marker-end="url(#lmj8-ah)" />
      <rect class="n" x="56" y="184" width="210" height="56" rx="6" />
      <text class="t-b" x="161" y="203">İleri beslemeli ağ</text>
      <text class="t-xs t-muted" x="161" y="223">her konum için ayrı</text>
      <text class="t-sm t-b" x="293" y="176">× N</text>

      <path class="l" d="M161 256 V276" marker-end="url(#lmj8-ah)" />
      <rect class="n-info" x="46" y="280" width="230" height="40" rx="6" />
      <text class="t-sm t-b t-on-info" x="161" y="300">Kodlayıcı çıktısı (bellek)</text>

      <rect class="n-ghost" x="400" y="96" width="290" height="224" rx="8" />
      <path class="l" d="M526 78 V108" marker-end="url(#lmj8-ah)" />
      <rect class="n-accent" x="416" y="112" width="220" height="56" rx="6" />
      <text class="t-b t-on-accent" x="526" y="131">Maskeli öz-dikkat</text>
      <text class="t-xs t-on-accent" x="526" y="151">yalnızca yazılmış token'lara</text>
      <path class="l" d="M526 168 V176" marker-end="url(#lmj8-ah)" />
      <rect class="n-tip" x="416" y="180" width="220" height="56" rx="6" />
      <text class="t-b t-on-tip" x="526" y="199">Çapraz dikkat</text>
      <text class="t-xs t-on-tip" x="526" y="219">kodlayıcının çıktısına bakar</text>
      <path class="l" d="M526 236 V244" marker-end="url(#lmj8-ah)" />
      <rect class="n" x="416" y="248" width="220" height="56" rx="6" />
      <text class="t-b" x="526" y="267">İleri beslemeli ağ</text>
      <text class="t-xs t-muted" x="526" y="287">her konum için ayrı</text>
      <text class="t-sm t-b" x="663" y="208">× N</text>

      <path class="l-tip" d="M276 300 H360 V208 H412" marker-end="url(#lmj8-ah-tip)" />
      <text class="t-xs t-tip" x="360" y="324">her blokta</text>
      <text class="t-xs t-tip" x="360" y="338">kullanılır</text>

      <path class="l" d="M526 320 V336" marker-end="url(#lmj8-ah)" />
      <rect class="n-tip" x="411" y="340" width="230" height="40" rx="6" />
      <text class="t-sm t-b t-on-tip" x="526" y="360">Sonraki token: to</text>
    </svg>
  </DiagramFrame>
</template>
