<template>
  <DiagramFrame caption="Yalnızca kod çözücü bir LLM'in hattı. Metin token'lara bölünür, her token kimliği gömme tablosunda bir vektöre çevrilir, vektörler N blok boyunca işlenir. Çıktı başlığı son token'ın vektöründen sözlükteki her token için bir skor üretir, softmax bu skorları olasılığa çevirir. Seçilen token metne eklenir ve hat bir sonraki token için baştan çalışır.">
    <svg viewBox="0 0 720 380" role="img" aria-labelledby="lmc1-title lmc1-desc">
      <title id="lmc1-title">Bir LLM'in uçtan uca hattı</title>
      <desc id="lmc1-desc">Üst sırada metin, tokenizer, token kimlikleri ve gömme tablosu soldan sağa dizilir. Orta sırada Blok 1, Blok 2 ve Blok N'den oluşan Transformer blokları yığını vardır. Alt sırada çıktı başlığı, logitler, softmax ve seçilen sonraki token yer alır. Seçilen token'dan metne dönen kesikli bir ok döngüyü gösterir.</desc>
      <defs>
        <marker id="lmc1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmc1-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="24" y="24" width="141" height="56" rx="6" />
      <text class="t-b" x="94" y="42">Metin</text>
      <text class="t-xs t-muted" x="94" y="62">Kedi halının üstünde</text>

      <rect class="n" x="190" y="24" width="120" height="56" rx="6" />
      <text class="t-b" x="250" y="42">Tokenizer</text>
      <text class="t-xs t-muted" x="250" y="62">metni parçalar</text>

      <rect class="n" x="335" y="24" width="160" height="56" rx="6" />
      <text class="t-b" x="415" y="42">Token kimlikleri</text>
      <text class="t-xs t-muted t-mono" x="415" y="62">[0, 1, 2, 3]</text>

      <rect class="n-info" x="520" y="24" width="180" height="56" rx="6" />
      <text class="t-b t-on-info" x="610" y="42">Gömme tablosu</text>
      <text class="t-xs t-on-info" x="610" y="62">her kimliğe bir vektör</text>

      <path class="l" d="M165 52 H186" marker-end="url(#lmc1-ah)" />
      <path class="l" d="M310 52 H331" marker-end="url(#lmc1-ah)" />
      <path class="l" d="M495 52 H516" marker-end="url(#lmc1-ah)" />

      <path class="l" d="M610 80 V100 H105 V170" marker-end="url(#lmc1-ah)" />

      <rect class="n-ghost" x="24" y="120" width="676" height="108" rx="8" />
      <text class="t-sm t-b" x="362" y="138">N adet Transformer bloğu (Llama 3 8B'de N = 32)</text>
      <text class="t-xs t-muted" x="362" y="156">her blokta önce dikkat, sonra ileri besleme · vektörlerin boyu değişmez</text>

      <rect class="n-accent" x="40" y="174" width="130" height="40" rx="6" />
      <text class="t-b t-on-accent" x="105" y="194">Blok 1</text>
      <rect class="n-accent" x="200" y="174" width="130" height="40" rx="6" />
      <text class="t-b t-on-accent" x="265" y="194">Blok 2</text>
      <text class="t-lg t-muted" x="385" y="194">· · ·</text>
      <rect class="n-accent" x="440" y="174" width="130" height="40" rx="6" />
      <text class="t-b t-on-accent" x="505" y="194">Blok N</text>

      <path class="l" d="M170 194 H196" marker-end="url(#lmc1-ah)" />
      <path class="l" d="M330 194 H356" />
      <path class="l" d="M414 194 H436" marker-end="url(#lmc1-ah)" />

      <path class="l" d="M570 194 H680 V246 H95 V262" marker-end="url(#lmc1-ah)" />

      <rect class="n" x="24" y="266" width="142" height="56" rx="6" />
      <text class="t-b" x="95" y="284">Çıktı başlığı</text>
      <text class="t-xs t-muted" x="95" y="304">son vektörden skor</text>

      <rect class="n" x="190" y="266" width="160" height="56" rx="6" />
      <text class="t-b" x="270" y="284">Logitler</text>
      <text class="t-xs t-muted" x="270" y="304">token başına bir skor</text>

      <rect class="n" x="374" y="266" width="146" height="56" rx="6" />
      <text class="t-b" x="447" y="284">Softmax</text>
      <text class="t-xs t-muted" x="447" y="304">skorlar → olasılık</text>

      <rect class="n-tip" x="545" y="266" width="155" height="56" rx="6" />
      <text class="t-b t-on-tip" x="622" y="284">Sonraki token</text>
      <text class="t-xs t-on-tip t-mono" x="622" y="304">" uyuyor"</text>

      <path class="l" d="M166 294 H186" marker-end="url(#lmc1-ah)" />
      <path class="l" d="M350 294 H370" marker-end="url(#lmc1-ah)" />
      <path class="l" d="M520 294 H541" marker-end="url(#lmc1-ah)" />

      <path class="l-accent l-dash" d="M622 322 V346 H12 V52 H20" marker-end="url(#lmc1-ah-accent)" />
      <text class="t-xs t-accent" x="330" y="362">seçilen token metne eklenir, hat bir sonraki token için baştan çalışır</text>
    </svg>
  </DiagramFrame>
</template>
