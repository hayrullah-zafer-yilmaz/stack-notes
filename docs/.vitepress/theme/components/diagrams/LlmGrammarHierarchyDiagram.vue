<template>
  <DiagramFrame caption="Düzenli ifadeler (regex), bağlamdan bağımsız dilbilgilerinin (CFG) bir alt kümesidir. Regex'i sonlu durumlu bir makine tanır; belleği yalnızca bulunduğu durumdur. CFG'yi tanımak için bir yığın gerekir, bu yüzden CFG iç içe ve dengeli yapıları, örneğin istenen derinlikte iç içe JSON'u tarif edebilir.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="lmi6-title lmi6-desc">
      <title id="lmi6-title">Düzenli diller ve bağlamdan bağımsız diller</title>
      <desc id="lmi6-desc">Dış kutu bağlamdan bağımsız dilleri gösterir: yığınlı otomatla tanınırlar ve JSON, iç içe listeler, aritmetik ifadeler ve programlama dillerinin sözdizimi örnektir. İçteki kutu düzenli dilleri gösterir: sonlu durumlu makineyle tanınırlar ve saat, tarih, telefon numarası ve ürün kodu örnektir. Sağdaki kesikli kutu, yalnızca CFG'nin tarif edebildiği iç içe liste ve dengeli parantez örneklerini verir.</desc>

      <rect class="n-info" x="10" y="10" width="700" height="240" rx="10" />
      <text class="t-lg t-on-info t-start" x="28" y="36">Bağlamdan bağımsız diller (CFG)</text>
      <text class="t-xs t-on-info t-start" x="28" y="58">tanıyan makine: yığınlı otomat (pushdown automaton), yani durum + yığın</text>
      <text class="t-xs t-on-info t-start" x="28" y="78">örnek: JSON, iç içe listeler, aritmetik ifadeler, programlama dillerinin sözdizimi</text>

      <rect class="n-accent" x="28" y="100" width="380" height="130" rx="8" />
      <text class="t-b t-on-accent t-start" x="44" y="124">Düzenli diller (regex)</text>
      <text class="t-xs t-on-accent t-start" x="44" y="146">tanıyan makine: sonlu durumlu otomat (FSM)</text>
      <text class="t-xs t-on-accent t-start" x="44" y="166">belleği yalnızca bulunduğu durumdur</text>
      <text class="t-xs t-mono t-on-accent t-start" x="44" y="194">saat: [0-9]{2}:[0-9]{2}</text>
      <text class="t-xs t-mono t-on-accent t-start" x="44" y="212">tarih: \d{4}-\d{2}-\d{2}</text>

      <rect class="n-ghost" x="428" y="100" width="264" height="130" rx="8" />
      <text class="t-b t-start" x="444" y="124">Regex'in yapamadığı</text>
      <text class="t-xs t-muted t-start" x="444" y="146">sınırsız derinlikte iç içe yapı:</text>
      <text class="t-xs t-mono t-start" x="444" y="172">[1,[2,[3,[4]]]]</text>
      <text class="t-xs t-mono t-start" x="444" y="192">((())) ve aⁿbⁿ</text>
      <text class="t-xs t-muted t-start" x="444" y="214">açılanları saymak için yığın gerekir</text>
    </svg>
  </DiagramFrame>
</template>
