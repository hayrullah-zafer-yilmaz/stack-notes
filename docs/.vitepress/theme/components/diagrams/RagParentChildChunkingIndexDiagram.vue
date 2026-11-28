<template>
  <DiagramFrame caption="Örnek metnin ebeveyn-çocuk indeksi. Belgenin üç bölümü üç ebeveyn olur ve metinleriyle birlikte bir belge deposunda kimlikleriyle saklanır; ebeveynler gömülmez. Her bölümün cümleleri çocuk olur: 5, 4 ve 3 cümle, toplam 12 çocuk. Çocuklar gömülüp vektör indeksine yazılır ve üst verilerinde ebeveyn kimliğini taşır. Sorgu sırasında bulunan çocuktan ebeveyne bu kimlikle geçilir.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="r05o-title r05o-desc">
      <title id="r05o-title">Ebeveyn-çocuk indeksinin yapısı</title>
      <desc id="r05o-desc">Solda belge ve üç bölümü: Yıllık izin, Hastalık izni, Uzaktan çalışma. Ortada ebeveyn deposu: e0, e1 ve e2 kayıtları; her biri bölüm metnini, belge ve erişim bilgisini taşır. Sağda çocuk indeksi: e0 için beş, e1 için dört, e2 için üç çocuk satırı; her satırda çocuk kimliği, vektör ve ebeveyn kimliği var. Çocuk gruplarından ebeveynlere kesikli oklar gidiyor.</desc>
      <defs>
        <marker id="r05o-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="90" y="24">belge</text>
      <rect class="n-ghost" x="20" y="40" width="140" height="256" rx="6" />
      <rect class="n-plain" x="30" y="60" width="120" height="60" rx="4" />
      <text class="t-xs" x="90" y="90">Yıllık izin</text>
      <rect class="n-plain" x="30" y="150" width="120" height="60" rx="4" />
      <text class="t-xs" x="90" y="180">Hastalık izni</text>
      <rect class="n-plain" x="30" y="223" width="120" height="60" rx="4" />
      <text class="t-xs" x="90" y="253">Uzaktan çalışma</text>

      <path class="l" d="M152 90 H214" marker-end="url(#r05o-ah)" />
      <path class="l" d="M152 180 H214" marker-end="url(#r05o-ah)" />
      <path class="l" d="M152 253 H214" marker-end="url(#r05o-ah)" />

      <text class="t-sm t-b" x="290" y="24">ebeveyn deposu</text>
      <rect class="n-info" x="220" y="66" width="140" height="48" rx="4" />
      <text class="t-sm t-b t-on-info" x="290" y="83">e0 · Yıllık izin</text>
      <text class="t-xs t-on-info" x="290" y="101">metin, belge, erişim</text>
      <rect class="n-info" x="220" y="156" width="140" height="48" rx="4" />
      <text class="t-sm t-b t-on-info" x="290" y="173">e1 · Hastalık</text>
      <text class="t-xs t-on-info" x="290" y="191">metin, belge, erişim</text>
      <rect class="n-info" x="220" y="229" width="140" height="48" rx="4" />
      <text class="t-sm t-b t-on-info" x="290" y="246">e2 · Uzaktan</text>
      <text class="t-xs t-on-info" x="290" y="264">metin, belge, erişim</text>
      <text class="t-xs t-muted" x="290" y="296">gömülmez, kimlikle okunur</text>

      <text class="t-sm t-b" x="560" y="24">çocuk indeksi (vektör)</text>
      <rect class="n-accent" x="420" y="44" width="280" height="16" rx="2" />
      <text class="t-xs t-on-accent t-start" x="428" y="52">e0/c0 · vektör · ebeveyn: e0</text>
      <rect class="n-accent" x="420" y="62" width="280" height="16" rx="2" />
      <text class="t-xs t-on-accent t-start" x="428" y="70">e0/c1 · vektör · ebeveyn: e0</text>
      <rect class="n-accent" x="420" y="80" width="280" height="16" rx="2" />
      <text class="t-xs t-on-accent t-start" x="428" y="88">e0/c2 · vektör · ebeveyn: e0</text>
      <rect class="n-accent" x="420" y="98" width="280" height="16" rx="2" />
      <text class="t-xs t-on-accent t-start" x="428" y="106">e0/c3 · vektör · ebeveyn: e0</text>
      <rect class="n-accent" x="420" y="116" width="280" height="16" rx="2" />
      <text class="t-xs t-on-accent t-start" x="428" y="124">e0/c4 · vektör · ebeveyn: e0</text>

      <rect class="n-accent" x="420" y="144" width="280" height="16" rx="2" />
      <text class="t-xs t-on-accent t-start" x="428" y="152">e1/c0 · vektör · ebeveyn: e1</text>
      <rect class="n-accent" x="420" y="162" width="280" height="16" rx="2" />
      <text class="t-xs t-on-accent t-start" x="428" y="170">e1/c1 · vektör · ebeveyn: e1</text>
      <rect class="n-accent" x="420" y="180" width="280" height="16" rx="2" />
      <text class="t-xs t-on-accent t-start" x="428" y="188">e1/c2 · vektör · ebeveyn: e1</text>
      <rect class="n-accent" x="420" y="198" width="280" height="16" rx="2" />
      <text class="t-xs t-on-accent t-start" x="428" y="206">e1/c3 · vektör · ebeveyn: e1</text>

      <rect class="n-accent" x="420" y="226" width="280" height="16" rx="2" />
      <text class="t-xs t-on-accent t-start" x="428" y="234">e2/c0 · vektör · ebeveyn: e2</text>
      <rect class="n-accent" x="420" y="244" width="280" height="16" rx="2" />
      <text class="t-xs t-on-accent t-start" x="428" y="252">e2/c1 · vektör · ebeveyn: e2</text>
      <rect class="n-accent" x="420" y="262" width="280" height="16" rx="2" />
      <text class="t-xs t-on-accent t-start" x="428" y="270">e2/c2 · vektör · ebeveyn: e2</text>

      <path class="l-dash" d="M416 90 H366" marker-end="url(#r05o-ah)" />
      <path class="l-dash" d="M416 180 H366" marker-end="url(#r05o-ah)" />
      <path class="l-dash" d="M416 253 H366" marker-end="url(#r05o-ah)" />
      <text class="t-xs t-muted" x="560" y="296">gömülür ve aranır</text>
    </svg>
  </DiagramFrame>
</template>
