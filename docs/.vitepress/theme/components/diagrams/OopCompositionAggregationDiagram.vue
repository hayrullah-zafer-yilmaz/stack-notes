<template>
  <DiagramFrame caption="UML'de iki tür sahip olma ilişkisi. Dolu baklava bileşimdir: Sipariş kalemleri siparişin içinde oluşturulur, başka bir siparişle paylaşılmaz ve sipariş ortadan kalkınca onlar da kalkar. Boş baklava toplamadır: Müşteri siparişten önce de vardı, birçok sipariş aynı müşteriyi gösterebilir ve sipariş silinse de müşteri yaşamaya devam eder.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="opf9-title opf9-desc">
      <title id="opf9-title">Bileşim ve toplama</title>
      <desc id="opf9-desc">Solda bileşim: Siparis kutusundan SiparisKalemi kutusuna bir çizgi, Siparis ucunda dolu bir baklava, çokluklar 1 ve yıldız. Altında üç kural: parça bütünün içinde oluşturulur, başka bütünle paylaşılmaz, bütünle birlikte biter. Sağda toplama: Siparis kutusundan Musteri kutusuna bir çizgi, Siparis ucunda boş bir baklava, çokluklar yıldız ve 1. Altında üç kural: parça dışarıdan verilir, birden çok bütün paylaşabilir, bütünden bağımsız yaşar. En altta C# karşılıkları: _kalemler.Add(new SiparisKalemi(...)) ve new Siparis(ayse).</desc>

      <text class="t-sm t-b" x="185" y="24">bileşim (composition)</text>
      <text class="t-sm t-b" x="535" y="24">toplama (aggregation)</text>
      <path class="l l-thin l-dash" d="M360 36 V288" />

      <rect class="n-accent" x="30" y="56" width="110" height="44" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="85" y="78">Siparis</text>
      <path class="ah" d="M140 78 L153 71 L166 78 L153 85 z" />
      <path class="l" d="M166 78 H210" />
      <rect class="n-accent" x="210" y="56" width="130" height="44" rx="4" />
      <text class="t-sm t-mono t-on-accent" x="275" y="78">SiparisKalemi</text>
      <text class="t-xs t-mono" x="176" y="66">1</text>
      <text class="t-xs t-mono" x="200" y="66">*</text>

      <text class="t-xs t-start" x="40" y="134">• parça, bütünün içinde oluşturulur</text>
      <text class="t-xs t-start" x="40" y="156">• başka bir bütünle paylaşılmaz</text>
      <text class="t-xs t-start" x="40" y="178">• bütün biterse parça da biter</text>

      <rect class="n-tip" x="30" y="210" width="310" height="60" rx="6" />
      <text class="t-xs t-on-tip" x="185" y="228">C#'ta: new, bütünün içinde</text>
      <text class="t-xs t-mono t-on-tip" x="185" y="250">_kalemler.Add(new SiparisKalemi(…))</text>

      <rect class="n-info" x="380" y="56" width="110" height="44" rx="4" />
      <text class="t-sm t-mono t-on-info" x="435" y="78">Siparis</text>
      <path class="n-plain" d="M490 78 L503 71 L516 78 L503 85 z" />
      <path class="l" d="M516 78 H580" />
      <rect class="n-info" x="580" y="56" width="120" height="44" rx="4" />
      <text class="t-sm t-mono t-on-info" x="640" y="78">Musteri</text>
      <text class="t-xs t-mono" x="526" y="66">*</text>
      <text class="t-xs t-mono" x="570" y="66">1</text>

      <text class="t-xs t-start" x="390" y="134">• parça, dışarıdan verilir</text>
      <text class="t-xs t-start" x="390" y="156">• birden çok bütün paylaşabilir</text>
      <text class="t-xs t-start" x="390" y="178">• bütün biterse parça yaşamaya devam eder</text>

      <rect class="n-tip" x="380" y="210" width="320" height="60" rx="6" />
      <text class="t-xs t-on-tip" x="540" y="228">C#'ta: referans dışarıdan gelir</text>
      <text class="t-xs t-mono t-on-tip" x="540" y="250">new Siparis(ayse)</text>
    </svg>
  </DiagramFrame>
</template>
