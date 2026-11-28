<template>
  <DiagramFrame caption="Üst verinin üç kaynağı. Kaynak sistem ve dosya özellikleri ucuzdur ve yapısı bellidir; yetki bilgisi yalnızca buradan gelir. Kurallar ucuzdur ama yalnızca biçimi bilinen alanları yakalar. LLM her alanı deneyebilir ama pahalıdır ve uydurabilir, bu yüzden çıktısı doğrulanır. Birleştirme adımı her alan için ayrı bir öncelik sırası kullanır ve seçilen değerin nereden geldiğini de saklar.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r04g-title r04g-desc">
      <title id="r04g-title">Üst verinin üç kaynağı ve birleştirme</title>
      <desc id="r04g-desc">Solda alt alta üç kutu: kaynak sistem ve dosya (yetki, adres, dosya özellikleri; ucuz, yapısı belli; yetki yalnız buradan), kurallar (etiketli tarih, belge numarası, başlık; ucuz, dar kapsam), LLM ve şema (tür, konu, özet, kişiler; pahalı, doğrulanmalı). Üçünden oklar ortadaki birleştirme kutusuna gider: alan başına öncelik, her değerin kaynağı, çatışma kaydı. Birleştirmeden parça üst verisine bir ok çıkar.</desc>
      <defs>
        <marker id="r04g-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="20" width="250" height="80" rx="8" />
      <text class="t-sm t-b t-on-info" x="145" y="40">Kaynak sistem ve dosya</text>
      <text class="t-xs t-on-info" x="145" y="60">yetki, adres, dosya özellikleri</text>
      <text class="t-xs t-on-info" x="145" y="76">ucuz · yapısı belli</text>
      <text class="t-xs t-b t-on-info" x="145" y="92">yetki yalnız buradan</text>

      <rect class="n-tip" x="20" y="116" width="250" height="70" rx="8" />
      <text class="t-sm t-b t-on-tip" x="145" y="136">Kurallar</text>
      <text class="t-xs t-on-tip" x="145" y="156">etiketli tarih, belge no, başlık</text>
      <text class="t-xs t-on-tip" x="145" y="172">ucuz · dar kapsam</text>

      <rect class="n-accent" x="20" y="202" width="250" height="78" rx="8" />
      <text class="t-sm t-b t-on-accent" x="145" y="222">LLM ve şema</text>
      <text class="t-xs t-on-accent" x="145" y="242">tür, konu, özet, kişiler</text>
      <text class="t-xs t-on-accent" x="145" y="258">pahalı · uydurabilir</text>
      <text class="t-xs t-b t-on-accent" x="145" y="272">çıktı doğrulanır</text>

      <path class="l" d="M270 60 L356 126" marker-end="url(#r04g-ah)" />
      <path class="l" d="M270 151 H356" marker-end="url(#r04g-ah)" />
      <path class="l" d="M270 241 L356 176" marker-end="url(#r04g-ah)" />

      <rect class="n-strong" x="360" y="96" width="180" height="110" rx="8" />
      <text class="t-sm t-b" x="450" y="120">Birleştirme</text>
      <text class="t-xs t-muted" x="450" y="144">alan başına öncelik</text>
      <text class="t-xs t-muted" x="450" y="162">her değerin kaynağı</text>
      <text class="t-xs t-muted" x="450" y="180">çatışma kaydı</text>

      <path class="l" d="M540 151 H576" marker-end="url(#r04g-ah)" />

      <rect class="n-plain" x="580" y="116" width="120" height="70" rx="8" />
      <text class="t-sm t-b" x="640" y="140">Parça</text>
      <text class="t-sm t-b" x="640" y="160">üst verisi</text>
    </svg>
  </DiagramFrame>
</template>
