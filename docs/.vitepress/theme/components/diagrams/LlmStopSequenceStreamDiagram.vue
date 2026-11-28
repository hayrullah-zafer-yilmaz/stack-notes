<template>
  <DiagramFrame caption="Durdurma dizisi \nSoru: modelin ürettiği dört token'a bölünmüştür: \n, So, ru ve :. Sunucu token'ları birleştirip metin üzerinde arar; dizi tamamlandığında üretimi keser. Dizinin kendisi cevaba eklenmez ve kesimden sonraki token'lar hiç üretilmez. Kullanıcıya yalnızca bir boşluk ve 4 karakterinden oluşan metin döner.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="lmh7-title lmh7-desc">
      <title id="lmh7-title">Durdurma dizisinin token akışında yakalanması</title>
      <desc id="lmh7-desc">Bir satırda yedi token kutusu vardır: boşluk 4, yeni satır, So, ru, iki nokta, boşluk En ve boşluk uzun. Yeni satırdan iki noktaya kadar olan dört kutu, durdurma dizisi olarak bir parantezle işaretlidir. İlk kutudan sonra kırmızı kesikli bir kesim çizgisi vardır. Son iki kutu kesikli çizilmiştir ve hiç üretilmez yazar. Altta dönen metin ve bitiş nedeni kutuları bulunur.</desc>

      <text class="t-sm t-muted t-start" x="44" y="22">modelin ürettiği token'lar (soldan sağa)</text>

      <rect class="n-tip" x="44" y="40" width="80" height="44" rx="6" />
      <text class="t-b t-mono t-on-tip" x="84" y="62">" 4"</text>

      <rect class="n-warn" x="136" y="40" width="80" height="44" rx="6" />
      <text class="t-b t-mono t-on-warn" x="176" y="62">"\n"</text>
      <rect class="n-warn" x="228" y="40" width="80" height="44" rx="6" />
      <text class="t-b t-mono t-on-warn" x="268" y="62">"So"</text>
      <rect class="n-warn" x="320" y="40" width="80" height="44" rx="6" />
      <text class="t-b t-mono t-on-warn" x="360" y="62">"ru"</text>
      <rect class="n-warn" x="412" y="40" width="80" height="44" rx="6" />
      <text class="t-b t-mono t-on-warn" x="452" y="62">":"</text>

      <rect class="n-ghost" x="504" y="40" width="80" height="44" rx="6" />
      <text class="t-b t-mono t-muted" x="544" y="62">" En"</text>
      <rect class="n-ghost" x="596" y="40" width="80" height="44" rx="6" />
      <text class="t-b t-mono t-muted" x="636" y="62">" uzun"</text>
      <text class="t-xs t-muted" x="590" y="100">hiç üretilmez</text>

      <path class="l-danger l-dash" d="M130 30 V94" />
      <text class="t-xs t-danger t-b t-end" x="125" y="100">kesim</text>

      <path class="l-warn" d="M138 96 V104 H490 V96" />
      <path class="l-warn" d="M314 104 V114" />
      <text class="t-sm t-warn t-b" x="314" y="128">durdurma dizisi "\nSoru:" dört token'a yayılmış</text>
      <text class="t-xs t-muted" x="314" y="146">tek bir token'la karşılaştırmak işe yaramaz; birleşen metne bakılır</text>

      <rect class="n-tip" x="44" y="176" width="300" height="72" rx="6" />
      <text class="t-b t-on-tip" x="194" y="198">Dönen metin</text>
      <text class="t-b t-mono t-on-tip" x="194" y="224">" 4"</text>

      <rect class="n-info" x="376" y="176" width="300" height="72" rx="6" />
      <text class="t-b t-on-info" x="526" y="198">Bitiş nedeni</text>
      <text class="t-xs t-mono t-on-info" x="526" y="218">OpenAI: finish_reason "stop"</text>
      <text class="t-xs t-mono t-on-info" x="526" y="235">Anthropic: stop_reason "stop_sequence"</text>
    </svg>
  </DiagramFrame>
</template>
