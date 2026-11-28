<template>
  <DiagramFrame caption="GraphRAG'in indeksleme hattı (Edge ve arkadaşları, 2024). Belgeler metin birimlerine bölünür, bir LLM her birimden varlıkları, ilişkileri ve iddiaları çıkarır. Aynı adlı varlıklar tek düğümde birleşir ve açıklamaları özetlenir. Leiden algoritması grafı hiyerarşik topluluklara ayırır ve her topluluk için, alt düzeylerden üst düzeylere doğru bir özet yazılır. Turuncu kutular LLM çağrısı gerektiren adımlardır; indeksleme maliyetinin büyük kısmı bunlardan gelir.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="r10k-title r10k-desc">
      <title id="r10k-title">GraphRAG indeksleme: metinden topluluk özetlerine</title>
      <desc id="r10k-desc">Soldan sağa altı kutu: belgeler; metin birimleri, 600 token ve 100 token örtüşme; varlık, ilişki ve iddia çıkarma, LLM ile; graf, aynı varlıkları birleştirme ve açıklama özetleme, LLM ile; Leiden ile hiyerarşik topluluklar, C0 kökten C3'e; topluluk özetleri, aşağıdan yukarıya, LLM ile. LLM kullanan üç kutu farklı renktedir.</desc>
      <defs>
        <marker id="r10k-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="8" y="60" width="104" height="96" rx="8" />
      <text class="t-sm t-b" x="60" y="90">Belgeler</text>
      <text class="t-xs t-muted" x="60" y="114">ham metin</text>
      <path class="l" d="M112 108 H126" marker-end="url(#r10k-ah)" />

      <rect class="n-info" x="128" y="60" width="104" height="96" rx="8" />
      <text class="t-sm t-b t-on-info" x="180" y="84">Metin</text>
      <text class="t-sm t-b t-on-info" x="180" y="100">birimleri</text>
      <text class="t-xs t-on-info" x="180" y="122">600 token</text>
      <text class="t-xs t-on-info" x="180" y="138">100 örtüşme</text>
      <path class="l" d="M232 108 H246" marker-end="url(#r10k-ah)" />

      <rect class="n-warn" x="248" y="60" width="104" height="96" rx="8" />
      <text class="t-sm t-b t-on-warn" x="300" y="84">Çıkarma</text>
      <text class="t-xs t-on-warn" x="300" y="106">varlık, ilişki,</text>
      <text class="t-xs t-on-warn" x="300" y="122">iddia</text>
      <text class="t-xs t-on-warn" x="300" y="138">+ toplama turu</text>
      <path class="l" d="M352 108 H366" marker-end="url(#r10k-ah)" />

      <rect class="n-warn" x="368" y="60" width="104" height="96" rx="8" />
      <text class="t-sm t-b t-on-warn" x="420" y="84">Graf</text>
      <text class="t-xs t-on-warn" x="420" y="106">aynı adlar</text>
      <text class="t-xs t-on-warn" x="420" y="122">birleşir,</text>
      <text class="t-xs t-on-warn" x="420" y="138">özet yazılır</text>
      <path class="l" d="M472 108 H486" marker-end="url(#r10k-ah)" />

      <rect class="n-accent" x="488" y="60" width="104" height="96" rx="8" />
      <text class="t-sm t-b t-on-accent" x="540" y="84">Topluluklar</text>
      <text class="t-xs t-on-accent" x="540" y="106">Leiden,</text>
      <text class="t-xs t-on-accent" x="540" y="122">hiyerarşik</text>
      <text class="t-xs t-on-accent" x="540" y="138">C0 ... C3</text>
      <path class="l" d="M592 108 H606" marker-end="url(#r10k-ah)" />

      <rect class="n-warn" x="608" y="60" width="104" height="96" rx="8" />
      <text class="t-sm t-b t-on-warn" x="660" y="84">Topluluk</text>
      <text class="t-sm t-b t-on-warn" x="660" y="100">özetleri</text>
      <text class="t-xs t-on-warn" x="660" y="122">aşağıdan</text>
      <text class="t-xs t-on-warn" x="660" y="138">yukarıya</text>

      <text class="t-xs t-b t-warn" x="300" y="44">LLM</text>
      <text class="t-xs t-b t-warn" x="420" y="44">LLM</text>
      <text class="t-xs t-b t-warn" x="660" y="44">LLM</text>
      <text class="t-xs t-muted" x="540" y="44">graf algoritması</text>

      <text class="t-xs t-muted" x="360" y="190">her parça için en az bir LLM çağrısı, her varlık ve her topluluk için birer çağrı daha</text>
      <text class="t-xs t-muted" x="360" y="210">sorgu sırasında kullanılanlar: varlıklar, ilişkiler, metin birimleri ve topluluk özetleri</text>
    </svg>
  </DiagramFrame>
</template>
