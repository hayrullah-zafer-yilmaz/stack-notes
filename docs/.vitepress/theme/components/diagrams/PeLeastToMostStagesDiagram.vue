<template>
  <DiagramFrame caption="En kolaydan en zora prompt'un iki aşaması. Birinci aşamada model problemi çözmeden yalnızca alt soruları yazar. İkinci aşamada alt sorular sırayla sorulur; her cevap bir sonraki prompt'a eklenir. Asıl soru en sona kalır ve o noktada gereken ara bilgi prompt'ta olduğu için tek adımlık bir problemdir.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="ped10-title ped10-desc">
      <title id="ped10-title">En kolaydan en zora prompt: ayrıştırma ve sırayla çözme</title>
      <desc id="ped10-desc">Üst bant, birinci aşama: problem kutusu, kaydırak, 4 dakika tırmanma, 1 dakika kayma, 15 dakika; ok; alt soru kutusu: bir tur kaç dakika sürer? Alt bant, ikinci aşama: dört kutu soldan sağa. Prompt 1: problem ve alt soru. Model: 4 + 1 = 5 dakika. Prompt 2: problem, alt soru ve cevabı, asıl soru. Model: 15 / 5 = 3, cevap 3. İlk cevaptan üçüncü kutuya giden ok: cevap prompt'a eklenir.</desc>
      <defs>
        <marker id="ped10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="ped10-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="22">1. aşama: ayrıştırma</text>
      <rect class="n" x="20" y="36" width="330" height="70" rx="6" />
      <text class="t-xs t-b" x="185" y="54">Problem</text>
      <text class="t-xs" x="185" y="74">Ece 4 dakikada tırmanıyor, 1 dakikada kayıyor.</text>
      <text class="t-xs" x="185" y="92">15 dakikada kaç kez kayabilir?</text>
      <path class="l" d="M350 71 H386" marker-end="url(#ped10-ah)" />
      <rect class="n-info" x="390" y="36" width="310" height="70" rx="6" />
      <text class="t-xs t-b t-on-info" x="545" y="54">Model: alt sorular (çözmeden)</text>
      <text class="t-xs t-on-info" x="545" y="74">1. Bir tur kaç dakika sürer?</text>
      <text class="t-xs t-on-info" x="545" y="92">2. 15 dakikada kaç tur sığar?</text>

      <text class="t-sm t-b t-start" x="20" y="142">2. aşama: sırayla çözme</text>
      <rect class="n" x="20" y="156" width="150" height="96" rx="6" />
      <text class="t-xs t-b" x="95" y="174">Prompt 1</text>
      <text class="t-xs" x="95" y="196">problem</text>
      <text class="t-xs" x="95" y="214">+ alt soru 1</text>

      <path class="l" d="M170 204 H192" marker-end="url(#ped10-ah)" />
      <rect class="n-accent" x="196" y="156" width="150" height="96" rx="6" />
      <text class="t-xs t-b t-on-accent" x="271" y="174">Model</text>
      <text class="t-xs t-mono t-on-accent" x="271" y="200">4 + 1 = 5</text>
      <text class="t-xs t-on-accent" x="271" y="220">Cevap: 5 dakika</text>

      <rect class="n" x="372" y="156" width="150" height="96" rx="6" />
      <text class="t-xs t-b" x="447" y="174">Prompt 2</text>
      <text class="t-xs" x="447" y="194">problem</text>
      <text class="t-xs t-accent" x="447" y="212">+ alt soru 1 ve cevabı</text>
      <text class="t-xs" x="447" y="230">+ alt soru 2</text>

      <path class="l" d="M522 204 H544" marker-end="url(#ped10-ah)" />
      <rect class="n-tip" x="548" y="156" width="150" height="96" rx="6" />
      <text class="t-xs t-b t-on-tip" x="623" y="174">Model</text>
      <text class="t-xs t-mono t-on-tip" x="623" y="200">15 / 5 = 3</text>
      <text class="t-sm t-b t-on-tip" x="623" y="222">Cevap: 3</text>

      <path class="l-accent" d="M271 252 V276 H447 V256" marker-end="url(#ped10-ah-accent)" />
      <text class="t-xs t-muted" x="359" y="292">cevap bir sonraki prompt'a eklenir</text>
    </svg>
  </DiagramFrame>
</template>
