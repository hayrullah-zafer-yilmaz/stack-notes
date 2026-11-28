<template>
  <DiagramFrame caption="Morris ve arkadaşlarının 2023'te önerdiği AGI seviyeleri (2025 sürümündeki adlarla). Satırlar başarımın derinliğini, sütunlar genişliğini gösterir. Yüzdelik dilimler vasıflı yetişkinlere göredir: 90. dilim, vasıflı yetişkinlerin yüzde 90'ından iyi olmak demektir. Makale, 2023'teki sohbet modellerini yalnızca genel sütunun 1. seviyesine koyar; üst seviyelerin genel karşılıklarına henüz ulaşılmadığını belirtir.">
    <svg viewBox="0 0 720 386" role="img" aria-labelledby="yza13-title yza13-desc">
      <title id="yza13-title">AGI seviyeleri: başarım ve genellik</title>
      <desc id="yza13-desc">Altı satırlı, üç sütunlu tablo. Sütunlar: seviye ve başarım, dar örnekler, genel örnekler. 0: Yapay zeka yok (yapay zeka içermeyen yazılım): dar örnekler Hesap makinesi, derleyici; genel örnekler Amazon Mechanical Turk; 1: Gelişmekte (vasıfsız insan düzeyi, biraz üstü): dar örnekler Basit kural sistemleri, SHRDLU; genel örnekler ChatGPT, Llama 2, Gemini; 2: Yetkin (en az 50. yüzdelik dilim): dar örnekler Akıllı hoparlörler, Watson; genel örnekler Henüz yok; 3: Uzman (en az 90. yüzdelik dilim): dar örnekler Grammarly, DALL-E 2; genel örnekler Henüz yok; 4: Olağanüstü (en az 99. yüzdelik dilim): dar örnekler Deep Blue, AlphaGo; genel örnekler Henüz yok; 5: İnsanüstü (insanların %100'ünden iyi): dar örnekler AlphaFold, AlphaZero; genel örnekler ASI: henüz yok.</desc>

      <rect class="n-strong" x="10" y="10" width="250" height="34" rx="6" />
      <text class="t-sm t-b" x="135" y="27">Seviye ve başarım</text>
      <rect class="n-strong" x="268" y="10" width="218" height="34" rx="6" />
      <text class="t-sm t-b" x="377" y="27">Dar (tek görev)</text>
      <rect class="n-strong" x="494" y="10" width="216" height="34" rx="6" />
      <text class="t-sm t-b" x="602" y="27">Genel (çok görev)</text>

      <rect class="n" x="10" y="50" width="250" height="46" rx="6" />
      <text class="t-sm t-b" x="135" y="65">0: Yapay zeka yok</text>
      <text class="t-xs t-muted" x="135" y="82">yapay zeka içermeyen yazılım</text>
      <rect class="n" x="268" y="50" width="218" height="46" rx="6" />
      <text class="t-xs" x="377" y="73">Hesap makinesi, derleyici</text>
      <rect class="n" x="494" y="50" width="216" height="46" rx="6" />
      <text class="t-xs" x="602" y="73">Amazon Mechanical Turk</text>

      <rect class="n" x="10" y="102" width="250" height="46" rx="6" />
      <text class="t-sm t-b" x="135" y="117">1: Gelişmekte</text>
      <text class="t-xs t-muted" x="135" y="134">vasıfsız insan düzeyi, biraz üstü</text>
      <rect class="n" x="268" y="102" width="218" height="46" rx="6" />
      <text class="t-xs" x="377" y="125">Basit kural sistemleri, SHRDLU</text>
      <rect class="n-accent" x="494" y="102" width="216" height="46" rx="6" />
      <text class="t-xs t-b t-on-accent" x="602" y="125">ChatGPT, Llama 2, Gemini</text>

      <rect class="n" x="10" y="154" width="250" height="46" rx="6" />
      <text class="t-sm t-b" x="135" y="169">2: Yetkin</text>
      <text class="t-xs t-muted" x="135" y="186">en az 50. yüzdelik dilim</text>
      <rect class="n" x="268" y="154" width="218" height="46" rx="6" />
      <text class="t-xs" x="377" y="177">Akıllı hoparlörler, Watson</text>
      <rect class="n-ghost" x="494" y="154" width="216" height="46" rx="6" />
      <text class="t-xs t-muted" x="602" y="177">Henüz yok</text>

      <rect class="n" x="10" y="206" width="250" height="46" rx="6" />
      <text class="t-sm t-b" x="135" y="221">3: Uzman</text>
      <text class="t-xs t-muted" x="135" y="238">en az 90. yüzdelik dilim</text>
      <rect class="n" x="268" y="206" width="218" height="46" rx="6" />
      <text class="t-xs" x="377" y="229">Grammarly, DALL-E 2</text>
      <rect class="n-ghost" x="494" y="206" width="216" height="46" rx="6" />
      <text class="t-xs t-muted" x="602" y="229">Henüz yok</text>

      <rect class="n" x="10" y="258" width="250" height="46" rx="6" />
      <text class="t-sm t-b" x="135" y="273">4: Olağanüstü</text>
      <text class="t-xs t-muted" x="135" y="290">en az 99. yüzdelik dilim</text>
      <rect class="n" x="268" y="258" width="218" height="46" rx="6" />
      <text class="t-xs" x="377" y="281">Deep Blue, AlphaGo</text>
      <rect class="n-ghost" x="494" y="258" width="216" height="46" rx="6" />
      <text class="t-xs t-muted" x="602" y="281">Henüz yok</text>

      <rect class="n" x="10" y="310" width="250" height="46" rx="6" />
      <text class="t-sm t-b" x="135" y="325">5: İnsanüstü</text>
      <text class="t-xs t-muted" x="135" y="342">insanların %100'ünden iyi</text>
      <rect class="n" x="268" y="310" width="218" height="46" rx="6" />
      <text class="t-xs" x="377" y="333">AlphaFold, AlphaZero</text>
      <rect class="n-ghost" x="494" y="310" width="216" height="46" rx="6" />
      <text class="t-xs t-muted" x="602" y="333">ASI: henüz yok</text>

      <text class="t-xs t-muted" x="360" y="372">Kaynak: Morris ve ark., Levels of AGI (arXiv 2311.02462, 2023; 5. sürüm 2025)</text>
    </svg>
  </DiagramFrame>
</template>
