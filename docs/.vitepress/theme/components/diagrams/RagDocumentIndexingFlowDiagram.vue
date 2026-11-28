<template>
  <DiagramFrame caption="Bir parça kaydı iki yoldan indekslenir. Metin gömme modeline girer ve vektörü, kaydın yüküyle birlikte vektör indeksine yazılır. Aynı metin sözcüklere ayrılır ve ters indekse yazılır. İki indeks de aynı parça kimliğini kullanır; hibrit getirme iki sonuç listesini bu kimlik üzerinden birleştirir. Hattın sonundaki tutarlılık denetimi, iki indeksin kimlik kümelerinin aynı olduğunu doğrular.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r06g-title r06g-desc">
      <title id="r06g-title">Bir parça kaydının iki indekse yazılması</title>
      <desc id="r06g-desc">Solda bir parça kaydı: kimlik, belge, sıra, metin ve üst veri. Kayıttan iki ok çıkar. Üstteki ok gömme modeline, oradan vektör indeksine gider. Alttaki ok sözcüklere ayırma adımına, oradan anahtar sözcük indeksine gider. İki indeks arasında kesikli bir çizgi aynı kimlik kümesini taşıdıklarını gösterir. İki indeksten çıkan oklar sağdaki hibrit getirme kutusunda birleşir.</desc>
      <defs>
        <marker id="r06g-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="60" width="160" height="140" rx="6" />
      <text class="t-sm t-b t-start" x="32" y="80">Parça kaydı</text>
      <text class="t-xs t-mono t-start" x="32" y="102">kimlik: 7e7e69a3…</text>
      <text class="t-xs t-start" x="32" y="122">belge: izin.md</text>
      <text class="t-xs t-start" x="32" y="142">sıra: 0</text>
      <text class="t-xs t-start" x="32" y="162">metin</text>
      <text class="t-xs t-start" x="32" y="182">erişim, kaynak, model</text>

      <path class="l" d="M180 100 L218 64" marker-end="url(#r06g-ah)" />
      <path class="l" d="M180 160 L218 196" marker-end="url(#r06g-ah)" />

      <rect class="n-accent" x="220" y="40" width="120" height="44" rx="6" />
      <text class="t-sm t-b t-on-accent" x="280" y="56">gömme modeli</text>
      <text class="t-xs t-on-accent" x="280" y="73">en pahalı adım</text>
      <rect class="n-info" x="220" y="176" width="120" height="44" rx="6" />
      <text class="t-sm t-b t-on-info" x="280" y="192">sözcüklere ayır</text>
      <text class="t-xs t-on-info" x="280" y="209">ucuz</text>

      <path class="l" d="M340 62 H378" marker-end="url(#r06g-ah)" />
      <path class="l" d="M340 198 H378" marker-end="url(#r06g-ah)" />

      <rect class="n-tip" x="380" y="32" width="170" height="60" rx="6" />
      <text class="t-sm t-b t-on-tip" x="465" y="54">Vektör indeksi</text>
      <text class="t-xs t-mono t-on-tip" x="465" y="76">7e7e69a3… → vektör, yük</text>
      <rect class="n-tip" x="380" y="168" width="170" height="60" rx="6" />
      <text class="t-sm t-b t-on-tip" x="465" y="190">Anahtar sözcük indeksi</text>
      <text class="t-xs t-mono t-on-tip" x="465" y="212">izin → {7e7e69a3…}</text>

      <path class="l l-thin l-dash" d="M465 94 V166" />
      <text class="t-xs t-b t-end" x="456" y="124">aynı kimlik</text>
      <text class="t-xs t-b t-end" x="456" y="140">kümesi</text>

      <path class="l" d="M550 62 L598 104" marker-end="url(#r06g-ah)" />
      <path class="l" d="M550 198 L598 156" marker-end="url(#r06g-ah)" />

      <rect class="n-plain" x="600" y="96" width="104" height="68" rx="6" />
      <text class="t-sm t-b" x="652" y="116">Hibrit getirme</text>
      <text class="t-xs t-muted" x="652" y="136">kimlik üzerinden</text>
      <text class="t-xs t-muted" x="652" y="152">birleştirir</text>

      <text class="t-xs t-muted" x="360" y="254">tutarlılık denetimi: yalnızca bir indekste bulunan kimlik sayısı 0 olmalı</text>
    </svg>
  </DiagramFrame>
</template>
