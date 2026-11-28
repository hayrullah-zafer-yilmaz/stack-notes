<template>
  <DiagramFrame caption="Aynı soru için iki az örnekli prompt ve temsili model cevapları. Soldaki prompt'un örneğinde yalnızca cevap var; model de doğrudan bir sayı yazar ve bütün hesabı o tek adıma sıkıştırmak zorunda kalır. Sağdaki prompt'un örneğinde çözüm adımları da yazılı; model yeni soruda da önce adımları yazar ve her ara sonuç sonraki token'lar için metinde durur.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="ped1-title ped1-desc">
      <title id="ped1-title">Sıradan az örnekli prompt ile düşünce zinciriyle prompt</title>
      <desc id="ped1-desc">Solda sıradan prompt: örnekte soru ve yalnızca "Cevap: 31", altında modelin yanlış cevabı "Cevap: 95". Sağda düşünce zinciriyle prompt: örnekte soru, "Çözüm: 3 * 12 = 36. 36 - 5 = 31." ve cevap; altında modelin adımları "120 - 75 = 45. 45 + 60 = 105." ve "Cevap: 105".</desc>
      <defs>
        <marker id="ped1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="185" y="26">Sıradan az örnekli prompt</text>
      <text class="t-b" x="535" y="26">Düşünce zinciriyle prompt</text>

      <rect class="n" x="20" y="44" width="330" height="132" rx="6" />
      <text class="t-xs t-mono t-start" x="34" y="66">Soru: 3 kutu, kutuda 12 kalem; 5 verildi.</text>
      <text class="t-xs t-mono t-start" x="34" y="86">Cevap: 31</text>
      <text class="t-xs t-mono t-start" x="34" y="126">Soru: 120 simit; 75 satıldı, 60 geldi.</text>
      <text class="t-xs t-mono t-start" x="34" y="146">Cevap:</text>

      <rect class="n" x="370" y="44" width="330" height="132" rx="6" />
      <text class="t-xs t-mono t-start" x="384" y="66">Soru: 3 kutu, kutuda 12 kalem; 5 verildi.</text>
      <text class="t-xs t-mono t-start t-accent" x="384" y="86">Çözüm: 3 * 12 = 36. 36 - 5 = 31.</text>
      <text class="t-xs t-mono t-start" x="384" y="106">Cevap: 31</text>
      <text class="t-xs t-mono t-start" x="384" y="136">Soru: 120 simit; 75 satıldı, 60 geldi.</text>
      <text class="t-xs t-mono t-start" x="384" y="156">Çözüm:</text>

      <path class="l" d="M185 176 V206" marker-end="url(#ped1-ah)" />
      <path class="l" d="M535 176 V206" marker-end="url(#ped1-ah)" />

      <rect class="n-warn" x="20" y="210" width="330" height="100" rx="6" />
      <text class="t-xs t-on-warn" x="185" y="230">model</text>
      <text class="t-lg t-mono t-on-warn" x="185" y="258">Cevap: 95</text>
      <text class="t-xs t-on-warn" x="185" y="290">bütün hesap tek bir sayıya sıkışır</text>

      <rect class="n-tip" x="370" y="210" width="330" height="100" rx="6" />
      <text class="t-xs t-on-tip" x="535" y="230">model</text>
      <text class="t-sm t-mono t-on-tip" x="535" y="254">120 - 75 = 45. 45 + 60 = 105.</text>
      <text class="t-lg t-mono t-on-tip" x="535" y="278">Cevap: 105</text>
      <text class="t-xs t-on-tip" x="535" y="298">her ara sonuç metne yazılır</text>
    </svg>
  </DiagramFrame>
</template>
