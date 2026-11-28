<template>
  <DiagramFrame caption="Kural tabanlı bir sistemin çalışma döngüsü. Yorumlayıcı önce çalışma belleğindeki olgularla koşulları sağlanan kuralları bulur (eşleştir). Birden fazla kural varsa birini seçer (çatışmayı çöz). Seçilen kuralın eylemleri belleği değiştirir (uygula). Döngü, eşleşen kural kalmayınca durur.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="yzb8-title yzb8-desc">
      <title id="yzb8-title">Eşleştir, çatışmayı çöz, uygula döngüsü</title>
      <desc id="yzb8-desc">Üstte çalışma belleği kutusu, içinde gece, hareket_var, isitma_gerekli ve evde_kimse_yok olguları. Solda kural tabanı kutusu: eğer koşullar, ise eylemler. Ortada soldan sağa üç adım: 1. eşleştir, 2. çatışmayı çöz, 3. uygula. Eşleştir adımı bellekten okur, uygula adımı belleğe yazar. Uygula adımından eşleştir adımına geri dönen bir ok sonraki döngüyü gösterir. Eşleştir adımından aşağıdaki kutuya giden ok, eşleşen kural yoksa sistemin durduğunu gösterir.</desc>
      <defs>
        <marker id="yzb8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzb8-ah-info" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzb8-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="180" y="20" width="520" height="70" rx="6" />
      <text class="t-b t-on-info" x="440" y="40">Çalışma belleği (olgular)</text>
      <text class="t-xs t-mono t-on-info" x="440" y="66">gece · hareket_var · isitma_gerekli · evde_kimse_yok</text>

      <rect class="n-strong" x="20" y="130" width="140" height="90" rx="6" />
      <text class="t-b" x="90" y="152">Kural tabanı</text>
      <text class="t-xs t-muted" x="90" y="176">EĞER koşullar</text>
      <text class="t-xs t-muted" x="90" y="194">İSE eylemler</text>

      <rect class="n" x="180" y="140" width="150" height="70" rx="6" />
      <text class="t-b" x="255" y="160">1. Eşleştir</text>
      <text class="t-xs t-muted" x="255" y="182">koşulları sağlanan</text>
      <text class="t-xs t-muted" x="255" y="196">kuralları bul</text>

      <rect class="n-accent" x="350" y="140" width="170" height="70" rx="6" />
      <text class="t-b t-on-accent" x="435" y="160">2. Çatışmayı çöz</text>
      <text class="t-xs t-on-accent" x="435" y="182">çatışma kümesinden</text>
      <text class="t-xs t-on-accent" x="435" y="196">tek kural seç</text>

      <rect class="n-tip" x="540" y="140" width="160" height="70" rx="6" />
      <text class="t-b t-on-tip" x="620" y="160">3. Uygula</text>
      <text class="t-xs t-on-tip" x="620" y="182">olgu ekle ya da sil</text>
      <text class="t-xs t-on-tip" x="620" y="196">(kural ateşlenir)</text>

      <path class="l" d="M160 175 H176" marker-end="url(#yzb8-ah)" />
      <path class="l" d="M330 175 H346" marker-end="url(#yzb8-ah)" />
      <path class="l" d="M520 175 H536" marker-end="url(#yzb8-ah)" />

      <path class="l-info" d="M255 90 V136" marker-end="url(#yzb8-ah-info)" />
      <text class="t-xs t-info t-start" x="263" y="113">okur</text>
      <path class="l-accent" d="M620 140 V94" marker-end="url(#yzb8-ah-accent)" />
      <text class="t-xs t-accent t-start" x="628" y="117">yazar</text>

      <path class="l l-dash" d="M620 210 V250 H280 V214" marker-end="url(#yzb8-ah)" />
      <text class="t-xs t-muted" x="450" y="264">sonraki döngü</text>

      <path class="l" d="M210 210 V268" marker-end="url(#yzb8-ah)" />
      <text class="t-xs t-muted t-end" x="202" y="240">eşleşme yoksa</text>
      <rect class="n-ghost" x="20" y="272" width="240" height="44" rx="6" />
      <text class="t-sm" x="140" y="294">Çatışma kümesi boş → dur</text>
    </svg>
  </DiagramFrame>
</template>
