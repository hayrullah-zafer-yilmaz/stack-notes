<template>
  <DiagramFrame caption="Nesne başlatıcılı örnekteki Etkinlik nesnesinin değerleri nereden geldi? Alan başlatıcıları önce çalışır: Kontenjan 100 ve boş bir Etiketler listesi. Yapıcı Ad'ı doğrular ve atar. Nesne başlatıcı en son çalışır: Kontenjan'ı 40 yapar ve var olan listeye iki etiket ekler. Sonraki adım, öncekinin yazdığını değiştirebilir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="opf6-title opf6-desc">
      <title id="opf6-title">Bir nesnenin ilk değerlerinin üç kaynağı</title>
      <desc id="opf6-desc">Solda alt alta üç kaynak kutusu: 1. alan başlatıcıları, 2. yapıcı, 3. nesne başlatıcı. Sağda Etkinlik nesnesi ve üç satırı: Ad, Kontenjan ve Etiketler. Ad satırına yapıcıdan ok gelir, değeri Caz Gecesi. Kontenjan satırına önce alan başlatıcısından 100, sonra nesne başlatıcıdan 40 gelir; 100 üstü çizilidir. Etiketler satırına alan başlatıcısı boş bir liste, nesne başlatıcı müzik ve caz etiketlerini getirir.</desc>
      <defs>
        <marker id="opf6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opf6-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opf6-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opf6-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="30" width="200" height="62" rx="6" />
      <text class="t-sm t-b t-on-info" x="120" y="48">1. Alan başlatıcıları</text>
      <text class="t-xs t-mono t-on-info" x="120" y="66">Kontenjan … = 100;</text>
      <text class="t-xs t-mono t-on-info" x="120" y="82">Etiketler … = [];</text>

      <rect class="n-accent" x="20" y="118" width="200" height="62" rx="6" />
      <text class="t-sm t-b t-on-accent" x="120" y="136">2. Yapıcı</text>
      <text class="t-xs t-mono t-on-accent" x="120" y="154">ThrowIfNullOrWhiteSpace(ad)</text>
      <text class="t-xs t-mono t-on-accent" x="120" y="170">Ad = ad;</text>

      <rect class="n-tip" x="20" y="206" width="200" height="62" rx="6" />
      <text class="t-sm t-b t-on-tip" x="120" y="224">3. Nesne başlatıcı</text>
      <text class="t-xs t-mono t-on-tip" x="120" y="242">Kontenjan = 40,</text>
      <text class="t-xs t-mono t-on-tip" x="120" y="258">Etiketler = { … }</text>

      <rect class="n-strong" x="420" y="30" width="280" height="238" rx="8" />
      <text class="t-sm t-b t-mono" x="560" y="50">Etkinlik</text>

      <rect class="n-plain" x="436" y="66" width="248" height="44" rx="6" />
      <text class="t-xs t-mono t-start" x="448" y="80">Ad</text>
      <text class="t-sm t-start" x="448" y="98">"Caz Gecesi"</text>

      <rect class="n-plain" x="436" y="126" width="248" height="56" rx="6" />
      <text class="t-xs t-mono t-start" x="448" y="140">Kontenjan</text>
      <text class="t-sm t-muted t-start" x="448" y="162">100</text>
      <path class="l l-thin" d="M444 162 H476" />
      <text class="t-sm t-muted" x="494" y="162">→</text>
      <text class="t-sm t-b t-start" x="512" y="162">40</text>

      <rect class="n-plain" x="436" y="198" width="248" height="56" rx="6" />
      <text class="t-xs t-mono t-start" x="448" y="212">Etiketler</text>
      <text class="t-sm t-muted t-start" x="448" y="234">[ ]</text>
      <text class="t-sm t-muted" x="494" y="234">→</text>
      <text class="t-sm t-b t-start" x="512" y="234">[ müzik, caz ]</text>

      <path class="l-info" d="M220 52 H300 V158 H432" marker-end="url(#opf6-ahi)" />
      <path class="l-info" d="M300 158 V226 H432" marker-end="url(#opf6-ahi)" />
      <path class="l-accent" d="M220 150 H260 V88 H432" marker-end="url(#opf6-aha)" />
      <path class="l-tip" d="M220 238 H340 V174 H432" marker-end="url(#opf6-aht)" />
      <path class="l-tip" d="M340 238 V246 H432" marker-end="url(#opf6-aht)" />
    </svg>
  </DiagramFrame>
</template>
