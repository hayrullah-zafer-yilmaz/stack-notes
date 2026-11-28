<template>
  <DiagramFrame caption="Bir RAG isteğinde kiracı kimliğinin geçmesi gereken yerler ve üç sızıntı noktası. Kiracı kimliği kimliği doğrulanmış oturumdan gelir ve önbellek anahtarına, vektör indeksine ve anahtar sözcük indeksine taşınır. (1) Sonradan eklenen bir arama yolunda filtrenin unutulması, (2) önbellek anahtarında kiracının bulunmaması ve (3) bir parçanın veri alımında yanlış kiracıyla indekse yazılması, başka bir kiracının metnini bağlama, oradan da cevaba taşır.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r12h-title r12h-desc">
      <title id="r12h-title">Kiracı kimliğinin yolu ve sızıntı noktaları</title>
      <desc id="r12h-desc">Üstte soldan sağa beş kutu oklarla bağlıdır: oturum, önbellek, getirici, prompt ve LLM. Getiricinin altında iki depo vardır: vektör indeksi ve anahtar sözcük indeksi. Oturumdan çıkan kesikli bir çizgi alttan önbelleğe ve iki depoya kiracı kimliğini taşır. Kırmızı numaralı üç daire sızıntı noktalarını gösterir: anahtar sözcük indeksinde eksik filtre, önbellekte kiracısız anahtar, vektör indeksinde yanlış kiracıya yazılmış parça. Sağ altta numaraların açıklaması vardır.</desc>
      <defs>
        <marker id="r12h-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="r12h-ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="60" width="100" height="56" rx="8" />
      <text class="t-sm t-b t-on-accent" x="70" y="80">Oturum</text>
      <text class="t-xs t-on-accent" x="70" y="98">kiracı = acme</text>
      <path class="l" d="M120 88 H146" marker-end="url(#r12h-ah)" />

      <rect class="n" x="150" y="60" width="110" height="56" rx="8" />
      <text class="t-sm t-b" x="205" y="80">Önbellek</text>
      <text class="t-xs t-muted" x="205" y="98">anahtar + kiracı</text>
      <path class="l" d="M260 88 H286" marker-end="url(#r12h-ah)" />

      <rect class="n-info" x="290" y="60" width="130" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="355" y="80">Getirici</text>
      <text class="t-xs t-on-info" x="355" y="98">vektör + sözcük</text>
      <path class="l" d="M420 88 H446" marker-end="url(#r12h-ah)" />

      <rect class="n" x="450" y="60" width="110" height="56" rx="8" />
      <text class="t-sm t-b" x="505" y="80">Prompt</text>
      <text class="t-xs t-muted" x="505" y="98">bağlam</text>
      <path class="l" d="M560 88 H586" marker-end="url(#r12h-ah)" />

      <rect class="n-tip" x="590" y="60" width="110" height="56" rx="8" />
      <text class="t-sm t-b t-on-tip" x="645" y="80">LLM</text>
      <text class="t-xs t-on-tip" x="645" y="98">cevap</text>

      <path class="l" d="M315 116 V152" marker-end="url(#r12h-ah)" />
      <path class="l" d="M395 116 V152" marker-end="url(#r12h-ah)" />
      <rect class="n" x="250" y="156" width="100" height="44" rx="6" />
      <text class="t-xs t-b" x="300" y="172">vektör</text>
      <text class="t-xs t-b" x="300" y="186">indeksi</text>
      <rect class="n" x="370" y="156" width="100" height="44" rx="6" />
      <text class="t-xs t-b" x="420" y="172">anahtar sözcük</text>
      <text class="t-xs t-b" x="420" y="186">indeksi</text>

      <path class="l-accent l-dash" d="M70 116 V228 H420" />
      <path class="l-accent" d="M205 228 V120" marker-end="url(#r12h-ah2)" />
      <path class="l-accent" d="M300 228 V204" marker-end="url(#r12h-ah2)" />
      <path class="l-accent" d="M420 228 V204" marker-end="url(#r12h-ah2)" />
      <text class="t-xs t-b t-accent" x="245" y="246">kiracı kimliği oturumdan her katmana gider</text>

      <circle class="n-danger" cx="470" cy="156" r="10" />
      <text class="t-xs t-b t-on-danger" x="470" y="156">1</text>
      <circle class="n-danger" cx="260" cy="60" r="10" />
      <text class="t-xs t-b t-on-danger" x="260" y="60">2</text>
      <circle class="n-danger" cx="350" cy="156" r="10" />
      <text class="t-xs t-b t-on-danger" x="350" y="156">3</text>

      <rect class="n-plain" x="486" y="140" width="224" height="80" rx="8" />
      <text class="t-xs t-start" x="498" y="160">1  eksik kiracı filtresi</text>
      <text class="t-xs t-start" x="498" y="180">2  kiracısız önbellek anahtarı</text>
      <text class="t-xs t-start" x="498" y="200">3  yanlış kiracıya yazılmış parça</text>
    </svg>
  </DiagramFrame>
</template>
