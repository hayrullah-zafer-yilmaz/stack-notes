<template>
  <DiagramFrame caption="Çöp toplayıcı neyin yaşadığına köklerden başlayarak karar verir. Yerel değişkenlerden ve statik alanlardan referans zinciriyle ulaşılabilen her nesne yaşar. Alttaki Departman ve Calisan birbirini gösterse de hiçbir kökten onlara giden yol yoktur; ikisi de, yalnız kalmış Rapor gibi, çöptür ve toplanır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="opf8-title opf8-desc">
      <title id="opf8-title">Köklerden erişilebilir ve erişilemez nesneler</title>
      <desc id="opf8-desc">Solda iki kök: sepet adlı yerel değişken ve Ayarlar.Gecerli adlı statik alan. sepet kökünden Sepet nesnesine, oradan List nesnesine, oradan Urun nesnesine oklar gider. Statik alandan Ayarlar nesnesine, oradan Tema nesnesine ok gider. Bunlar erişilebilir. Altta kesik çizgili bir bölgede Departman ve Calisan nesneleri birbirine karşılıklı ok gösterir, yanlarında tek başına bir Rapor nesnesi durur. Bu bölgeye hiçbir kökten ok gelmez; hepsi erişilemez.</desc>
      <defs>
        <marker id="opf8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opf8-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="95" y="24">kökler</text>
      <text class="t-sm t-b" x="455" y="24">erişilebilir nesneler: yaşar</text>

      <rect class="n-strong" x="20" y="56" width="150" height="44" rx="6" />
      <text class="t-xs t-muted" x="95" y="70">yerel değişken</text>
      <text class="t-sm t-mono" x="95" y="88">sepet</text>

      <rect class="n-strong" x="20" y="136" width="150" height="44" rx="6" />
      <text class="t-xs t-muted" x="95" y="150">statik alan</text>
      <text class="t-sm t-mono" x="95" y="168">Ayarlar.Gecerli</text>

      <rect class="n-accent" x="220" y="58" width="110" height="40" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="275" y="78">Sepet</text>
      <rect class="n-accent" x="390" y="58" width="130" height="40" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="455" y="78">List&lt;Urun&gt;</text>
      <rect class="n-accent" x="580" y="58" width="110" height="40" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="635" y="78">Urun</text>

      <rect class="n-accent" x="220" y="138" width="110" height="40" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="275" y="158">Ayarlar</text>
      <rect class="n-accent" x="390" y="138" width="130" height="40" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="455" y="158">Tema</text>

      <path class="l-accent" d="M170 78 H216" marker-end="url(#opf8-aha)" />
      <path class="l-accent" d="M330 78 H386" marker-end="url(#opf8-aha)" />
      <path class="l-accent" d="M520 78 H576" marker-end="url(#opf8-aha)" />
      <path class="l-accent" d="M170 158 H216" marker-end="url(#opf8-aha)" />
      <path class="l-accent" d="M330 158 H386" marker-end="url(#opf8-aha)" />

      <rect class="n-ghost" x="200" y="200" width="504" height="88" rx="8" />
      <text class="t-xs t-danger t-start" x="214" y="216">erişilemez: hiçbir kökten yol yok, çöptür</text>

      <rect class="n-plain" x="220" y="234" width="120" height="40" rx="6" />
      <text class="t-sm t-mono t-muted" x="280" y="254">Departman</text>
      <rect class="n-plain" x="420" y="234" width="120" height="40" rx="6" />
      <text class="t-sm t-mono t-muted" x="480" y="254">Calisan</text>
      <path class="l" d="M340 246 H416" marker-end="url(#opf8-ah)" />
      <path class="l" d="M420 262 H344" marker-end="url(#opf8-ah)" />
      <text class="t-xs t-muted" x="380" y="236">döngü</text>

      <rect class="n-plain" x="576" y="234" width="114" height="40" rx="6" />
      <text class="t-sm t-mono t-muted" x="633" y="254">Rapor</text>

      <text class="t-xs t-muted" x="95" y="230">köklerden</text>
      <text class="t-xs t-muted" x="95" y="246">ulaşılamayan</text>
      <text class="t-xs t-muted" x="95" y="262">her şey toplanır</text>
    </svg>
  </DiagramFrame>
</template>
