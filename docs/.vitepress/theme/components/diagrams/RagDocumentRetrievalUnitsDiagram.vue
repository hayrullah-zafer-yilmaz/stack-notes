<template>
  <DiagramFrame caption="Aynı sorgu, iki farklı getirme birimi. Solda getirici belgeleri sıralar ve en iyi belgenin tamamı bağlama girer. Sağda belgeler önceden parçalara bölünmüştür; getirici parçaları sıralar ve farklı belgelerden gelen en iyi üç parça bağlama girer. Kutuların içindeki küçük dikdörtgenler belgenin parçalarıdır; renkli olanlar bağlama girenlerdir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r02a-title r02a-desc">
      <title id="r02a-title">Belge düzeyinde ve parça düzeyinde getirme</title>
      <desc id="r02a-desc">İki panel. Solda belge düzeyinde getirme: sorgudan izin politikası belgesine bir ok gider ve bu belgenin beş parçasının hepsi renklidir. Sağda parça düzeyinde getirme: sorgudan iki belgeye ok gider; izin politikasının ikinci ve dördüncü parçası ile uzaktan çalışma belgesinin ilk parçası renklidir ve bir, iki, üç diye numaralanmıştır.</desc>
      <defs>
        <marker id="r02a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="10" y="10" width="340" height="270" rx="10" />
      <text class="t-sm t-b" x="180" y="30">Belge düzeyinde getirme</text>

      <rect class="n" x="22" y="135" width="72" height="40" rx="6" />
      <text class="t-sm t-b" x="58" y="155">Sorgu</text>
      <path class="l" d="M94 150 L121 84" marker-end="url(#r02a-ah)" />

      <rect class="n-plain" x="125" y="50" width="210" height="58" rx="6" />
      <text class="t-xs t-mono" x="230" y="66">izin_politikasi.md</text>
      <rect class="n-accent" x="138" y="80" width="32" height="16" rx="3" />
      <rect class="n-accent" x="176" y="80" width="32" height="16" rx="3" />
      <rect class="n-accent" x="214" y="80" width="32" height="16" rx="3" />
      <rect class="n-accent" x="252" y="80" width="32" height="16" rx="3" />
      <rect class="n-accent" x="290" y="80" width="32" height="16" rx="3" />

      <rect class="n-plain" x="125" y="118" width="210" height="58" rx="6" />
      <text class="t-xs t-mono" x="230" y="134">uzaktan_calisma.md</text>
      <rect class="n-plain" x="138" y="148" width="32" height="16" rx="3" />
      <rect class="n-plain" x="176" y="148" width="32" height="16" rx="3" />
      <rect class="n-plain" x="214" y="148" width="32" height="16" rx="3" />
      <rect class="n-plain" x="252" y="148" width="32" height="16" rx="3" />
      <rect class="n-plain" x="290" y="148" width="32" height="16" rx="3" />

      <rect class="n-plain" x="125" y="186" width="210" height="58" rx="6" />
      <text class="t-xs t-mono" x="230" y="202">masraf_politikasi.md</text>
      <rect class="n-plain" x="138" y="216" width="32" height="16" rx="3" />
      <rect class="n-plain" x="176" y="216" width="32" height="16" rx="3" />
      <rect class="n-plain" x="214" y="216" width="32" height="16" rx="3" />
      <rect class="n-plain" x="252" y="216" width="32" height="16" rx="3" />
      <rect class="n-plain" x="290" y="216" width="32" height="16" rx="3" />

      <text class="t-xs t-b t-accent" x="180" y="262">bağlama: en iyi belgenin tamamı</text>

      <rect class="n-ghost" x="370" y="10" width="340" height="270" rx="10" />
      <text class="t-sm t-b" x="540" y="30">Parça düzeyinde getirme</text>

      <rect class="n" x="382" y="135" width="72" height="40" rx="6" />
      <text class="t-sm t-b" x="418" y="155">Sorgu</text>
      <path class="l" d="M454 150 L481 84" marker-end="url(#r02a-ah)" />
      <path class="l" d="M454 155 H481" marker-end="url(#r02a-ah)" />

      <rect class="n-plain" x="485" y="50" width="210" height="58" rx="6" />
      <text class="t-xs t-mono" x="590" y="66">izin_politikasi.md</text>
      <rect class="n-plain" x="498" y="80" width="32" height="16" rx="3" />
      <rect class="n-accent" x="536" y="80" width="32" height="16" rx="3" />
      <text class="t-xs t-b t-on-accent" x="552" y="88">1</text>
      <rect class="n-plain" x="574" y="80" width="32" height="16" rx="3" />
      <rect class="n-accent" x="612" y="80" width="32" height="16" rx="3" />
      <text class="t-xs t-b t-on-accent" x="628" y="88">3</text>
      <rect class="n-plain" x="650" y="80" width="32" height="16" rx="3" />

      <rect class="n-plain" x="485" y="118" width="210" height="58" rx="6" />
      <text class="t-xs t-mono" x="590" y="134">uzaktan_calisma.md</text>
      <rect class="n-accent" x="498" y="148" width="32" height="16" rx="3" />
      <text class="t-xs t-b t-on-accent" x="514" y="156">2</text>
      <rect class="n-plain" x="536" y="148" width="32" height="16" rx="3" />
      <rect class="n-plain" x="574" y="148" width="32" height="16" rx="3" />
      <rect class="n-plain" x="612" y="148" width="32" height="16" rx="3" />
      <rect class="n-plain" x="650" y="148" width="32" height="16" rx="3" />

      <rect class="n-plain" x="485" y="186" width="210" height="58" rx="6" />
      <text class="t-xs t-mono" x="590" y="202">masraf_politikasi.md</text>
      <rect class="n-plain" x="498" y="216" width="32" height="16" rx="3" />
      <rect class="n-plain" x="536" y="216" width="32" height="16" rx="3" />
      <rect class="n-plain" x="574" y="216" width="32" height="16" rx="3" />
      <rect class="n-plain" x="612" y="216" width="32" height="16" rx="3" />
      <rect class="n-plain" x="650" y="216" width="32" height="16" rx="3" />

      <text class="t-xs t-b t-accent" x="540" y="262">bağlama: farklı belgelerden en iyi 3 parça</text>
    </svg>
  </DiagramFrame>
</template>
