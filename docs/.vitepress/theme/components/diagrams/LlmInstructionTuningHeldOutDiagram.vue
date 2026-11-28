<template>
  <DiagramFrame caption="FLAN'ın değerlendirme düzeni. Görevler kümelere ayrılır. Model bir küme dışındaki bütün kümelerle talimat ayarından geçer, sonra hiç görmediği o kümede örneksiz sınanır. NLI sınanırken ona çok benzeyen yeniden ifade kümesi de eğitimden çıkarılır. Şekilde kümelerin bir kısmı gösterilmiştir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="lmm10-title lmm10-desc">
      <title id="lmm10-title">Görev kümelerinin dışarıda bırakılmasıyla değerlendirme</title>
      <desc id="lmm10-desc">Solda talimat ayarında kullanılan sekiz görev kümesi: çeviri, özetleme, duygu analizi, soru-cevap, sağduyu, okuduğunu anlama, eş gönderim, yapıdan metne. Altta eğitimden çıkarılan yeniden ifade kümesi ve talimat ayarlı model. Sağda değerlendirme için ayrılan doğal dil çıkarımı kümesi. Modelden bu kümeye bir ok gider.</desc>
      <defs>
        <marker id="lmm10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmm10-ah-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="30">Talimat ayarında kullanılan kümeler</text>
      <text class="t-sm t-b" x="638" y="30">Sınav</text>

      <rect class="n-info" x="20" y="50" width="124" height="44" rx="6" />
      <text class="t-xs t-on-info" x="82" y="72">Çeviri</text>
      <rect class="n-info" x="154" y="50" width="124" height="44" rx="6" />
      <text class="t-xs t-on-info" x="216" y="72">Özetleme</text>
      <rect class="n-info" x="288" y="50" width="124" height="44" rx="6" />
      <text class="t-xs t-on-info" x="350" y="72">Duygu analizi</text>
      <rect class="n-info" x="422" y="50" width="124" height="44" rx="6" />
      <text class="t-xs t-on-info" x="484" y="72">Soru-cevap</text>
      <rect class="n-info" x="20" y="104" width="124" height="44" rx="6" />
      <text class="t-xs t-on-info" x="82" y="126">Sağduyu</text>
      <rect class="n-info" x="154" y="104" width="124" height="44" rx="6" />
      <text class="t-xs t-on-info" x="216" y="126">Okuduğunu anlama</text>
      <rect class="n-info" x="288" y="104" width="124" height="44" rx="6" />
      <text class="t-xs t-on-info" x="350" y="126">Eş gönderim</text>
      <rect class="n-info" x="422" y="104" width="124" height="44" rx="6" />
      <text class="t-xs t-on-info" x="484" y="126">Yapıdan metne</text>

      <rect class="n-warn" x="576" y="50" width="124" height="44" rx="6" />
      <text class="t-xs t-b t-on-warn" x="638" y="65">Doğal dil</text>
      <text class="t-xs t-b t-on-warn" x="638" y="81">çıkarımı (NLI)</text>

      <rect class="n-ghost" x="20" y="180" width="150" height="56" rx="6" />
      <text class="t-xs t-muted" x="95" y="197">Yeniden ifade</text>
      <text class="t-xs t-muted" x="95" y="213">NLI'ye çok benzer,</text>
      <text class="t-xs t-muted" x="95" y="228">o da çıkarıldı</text>

      <path class="l" d="M310 148 V176" marker-end="url(#lmm10-ah)" />
      <rect class="n-accent" x="200" y="180" width="220" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="310" y="200">Talimat ayarlı model</text>
      <text class="t-xs t-on-accent" x="310" y="219">hiç NLI örneği görmedi</text>

      <path class="l-warn" d="M420 208 H638 V98" marker-end="url(#lmm10-ah-warn)" />
      <text class="t-xs t-warn" x="530" y="196">örneksiz sınanır</text>
    </svg>
  </DiagramFrame>
</template>
