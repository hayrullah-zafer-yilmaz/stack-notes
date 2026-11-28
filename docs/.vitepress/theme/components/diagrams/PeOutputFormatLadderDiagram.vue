<template>
  <DiagramFrame caption="Çıktı biçimleri bir merdiven gibi sıralanabilir. Solda insanın okuyacağı serbest metin, sağda bir programın okuyacağı şemaya bağlı JSON vardır. Sağa gittikçe ayrıştırma kolaylaşır ve biçim garantisi artar, ama prompt'u ve kodu hazırlamak da biraz daha emek ister. Görevin gerektirdiği en soldaki basamağı seçin.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="pee3-title pee3-desc">
      <title id="pee3-title">Çıktı biçimi merdiveni</title>
      <desc id="pee3-desc">Soldan sağa beş kutu: serbest metin, tek etiket, satır biçimi, prompt ile istenen JSON ve şemaya bağlı JSON. Her kutunun altında o biçimin nasıl okunduğu yazar: okunur, eşleştirilir, satır satır ayrıştırılır, json.loads ile ayrıştırılır, API garantisi ve doğrulama. Altta soldan sağa bir ok, biçim garantisinin arttığını gösterir; solda insan okur, sağda program okur yazar.</desc>
      <defs>
        <marker id="pee3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="30" width="128" height="76" rx="6" />
      <text class="t-sm t-b" x="84" y="56">Serbest metin</text>
      <text class="t-xs t-muted" x="84" y="80">paragraf, Markdown</text>

      <rect class="n" x="158" y="30" width="128" height="76" rx="6" />
      <text class="t-sm t-b" x="222" y="56">Tek etiket</text>
      <text class="t-xs t-mono" x="222" y="80">iade</text>

      <rect class="n-info" x="296" y="30" width="128" height="76" rx="6" />
      <text class="t-sm t-b t-on-info" x="360" y="56">Satır biçimi</text>
      <text class="t-xs t-mono t-on-info" x="360" y="80">Ekip: iade</text>

      <rect class="n-info" x="434" y="30" width="128" height="76" rx="6" />
      <text class="t-sm t-b t-on-info" x="498" y="56">JSON (prompt ile)</text>
      <text class="t-xs t-mono t-on-info" x="498" y="80">{"ekip": "iade"}</text>

      <rect class="n-tip" x="572" y="30" width="128" height="76" rx="6" />
      <text class="t-sm t-b t-on-tip" x="636" y="56">Şemaya bağlı</text>
      <text class="t-xs t-on-tip" x="636" y="80">API kısıtlar</text>

      <text class="t-xs t-muted" x="84" y="132">okunur</text>
      <text class="t-xs t-muted" x="222" y="132">listeyle eşleştirilir</text>
      <text class="t-xs t-muted" x="360" y="132">satır satır ayrıştırılır</text>
      <text class="t-xs t-muted" x="498" y="132">json.loads + doğrulama</text>
      <text class="t-xs t-muted" x="636" y="132">yine doğrulanır</text>

      <path class="l-accent" d="M40 180 H680" marker-end="url(#pee3-ah)" />
      <text class="t-sm t-accent" x="360" y="170">biçim garantisi artar</text>
      <text class="t-sm t-b t-start" x="20" y="212">insan okur</text>
      <text class="t-sm t-b t-end" x="700" y="212">program okur</text>
      <text class="t-xs t-muted" x="360" y="246">Görevin gerektirdiğinden daha sağdaki basamak, gereksiz karmaşıklıktır.</text>
    </svg>
  </DiagramFrame>
</template>
