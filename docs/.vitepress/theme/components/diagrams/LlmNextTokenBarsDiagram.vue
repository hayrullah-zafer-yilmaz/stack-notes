<template>
  <DiagramFrame caption="Bir LLM'in tek işi: o ana kadarki metne bakıp sözlükteki her token için 'sıradaki bu olabilir' olasılığını vermek. Seçilen token metne eklenir ve aynı adım yeni metinle tekrarlanır. Olasılıklar örnek amaçlı uydurulmuştur.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lma1-title lma1-desc">
      <title id="lma1-title">Sonraki token tahmini: olasılık çubukları</title>
      <desc id="lma1-desc">Solda "Bugün hava çok" metni, ortada LLM kutusu. Sağda beş çubuk: güzel 0,42, sıcak 0,27, soğuk 0,15, bulutlu 0,09, diğer token'lar 0,07. Alttaki kesikli ok, seçilen "güzel" token'ının metne eklenip yeniden modele verildiğini gösterir.</desc>
      <defs>
        <marker id="lma1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lma1-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="110" width="170" height="60" rx="6" />
      <text class="t-b" x="105" y="132">Bugün hava çok</text>
      <text class="t-xs t-muted" x="105" y="152">şu ana kadarki metin</text>

      <path class="l" d="M190 140 H218" marker-end="url(#lma1-ah)" />

      <rect class="n-accent" x="222" y="110" width="120" height="60" rx="6" />
      <text class="t-b t-on-accent" x="282" y="132">LLM</text>
      <text class="t-xs t-on-accent" x="282" y="152">olasılık verir</text>

      <path class="l" d="M342 140 H376" marker-end="url(#lma1-ah)" />

      <text class="t-xs t-muted" x="560" y="30">sıradaki token için olasılıklar</text>

      <text class="t-sm t-end" x="470" y="60">güzel</text>
      <rect class="n-accent" x="480" y="48" width="189" height="24" rx="3" />
      <text class="t-sm t-b t-start" x="677" y="60">0,42</text>

      <text class="t-sm t-end" x="470" y="100">sıcak</text>
      <rect class="n" x="480" y="88" width="122" height="24" rx="3" />
      <text class="t-sm t-start" x="610" y="100">0,27</text>

      <text class="t-sm t-end" x="470" y="140">soğuk</text>
      <rect class="n" x="480" y="128" width="68" height="24" rx="3" />
      <text class="t-sm t-start" x="556" y="140">0,15</text>

      <text class="t-sm t-end" x="470" y="180">bulutlu</text>
      <rect class="n" x="480" y="168" width="41" height="24" rx="3" />
      <text class="t-sm t-start" x="529" y="180">0,09</text>

      <text class="t-sm t-end" x="470" y="220">diğer token'lar</text>
      <rect class="n" x="480" y="208" width="32" height="24" rx="3" />
      <text class="t-sm t-start" x="520" y="220">0,07</text>

      <path class="l-accent l-dash" d="M712 70 V275 H105 V174" marker-end="url(#lma1-ah-accent)" />
      <text class="t-xs t-accent" x="330" y="262">seçilen token eklenir: "Bugün hava çok güzel" → yeni adım</text>
    </svg>
  </DiagramFrame>
</template>
