<template>
  <DiagramFrame caption="IRCoT döngüsü. Önce soruyla K paragraf getirilir. Sonra iki adım sırayla tekrarlanır: LLM, toplanan paragraflara ve önceki düşüncelere bakarak bir sonraki düşünce cümlesini yazar; bu cümle yeni bir getirmenin sorgusu olur ve getirilen yeni paragraflar toplananlara eklenir. Döngü, düşünce cümlesi bir cevap içerdiğinde ya da adım sınırına gelindiğinde durur; ardından bir okuyucu model toplanan paragraflardan cevabı üretir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r08n-title r08n-desc">
      <title id="r08n-title">Getirme ile düşünce zincirini iç içe yürüten döngü</title>
      <desc id="r08n-desc">Soldan sağa: soru, ilk getirme ve toplanan paragraflar. Toplanan paragraflardan aşağı inen ok, bir sonraki düşünce cümlesini yazan LLM kutusuna gider. LLM'den sağa giden ok, cevap yazıldı mı ya da adım sınırı doldu mu sorusuna ulaşır. Evet ise yukarıdaki okuyucu kutusuna gidilir. Hayır ise aşağıdaki getirme kutusuna gidilir; getirmenin sorgusu son düşüncedir. Getirmeden çıkan ok sola dönüp yukarı çıkar ve toplanan paragraflara yeni paragrafları ekler. Solda IRCoT'un ayarları yazar.</desc>
      <defs>
        <marker id="r08n-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="40" width="80" height="44" rx="8" />
      <text class="t-sm t-b" x="60" y="62">Soru</text>

      <path class="l" d="M100 62 H126" marker-end="url(#r08n-ah)" />

      <rect class="n-plain" x="130" y="34" width="140" height="56" rx="8" />
      <text class="t-sm t-b" x="200" y="56">İlk getirme</text>
      <text class="t-xs t-muted" x="200" y="74">sorgu = soru, K parça</text>

      <path class="l" d="M270 62 H316" marker-end="url(#r08n-ah)" />

      <rect class="n-warn" x="320" y="34" width="160" height="56" rx="8" />
      <text class="t-sm t-b t-on-warn" x="400" y="56">Toplanan paragraflar</text>
      <text class="t-xs t-on-warn" x="400" y="74">tekilleştirilir, sınırlı</text>

      <path class="l" d="M400 90 V126" marker-end="url(#r08n-ah)" />

      <rect class="n-info" x="320" y="130" width="160" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="400" y="152">LLM düşünür</text>
      <text class="t-xs t-on-info" x="400" y="170">bir sonraki CoT cümlesi</text>

      <path class="l" d="M480 158 H506" marker-end="url(#r08n-ah)" />

      <rect class="n-plain" x="510" y="130" width="190" height="56" rx="28" />
      <text class="t-sm" x="605" y="152">"Cevap:" yazdı mı?</text>
      <text class="t-xs t-muted" x="605" y="170">ya da adım sınırı doldu mu?</text>

      <path class="l" d="M605 130 V94" marker-end="url(#r08n-ah)" />
      <text class="t-xs t-b t-start" x="613" y="116">evet</text>

      <rect class="n-tip" x="530" y="34" width="150" height="56" rx="8" />
      <text class="t-sm t-b t-on-tip" x="605" y="56">Okuyucu</text>
      <text class="t-xs t-on-tip" x="605" y="74">toplananlardan cevap</text>

      <path class="l" d="M605 186 V222" marker-end="url(#r08n-ah)" />
      <text class="t-xs t-b t-start" x="613" y="208">hayır</text>

      <rect class="n-plain" x="510" y="226" width="190" height="56" rx="8" />
      <text class="t-sm t-b" x="605" y="248">Getirme</text>
      <text class="t-xs t-muted" x="605" y="266">sorgu = son düşünce, K yeni</text>

      <path class="l" d="M510 254 H295 V74 H316" marker-end="url(#r08n-ah)" />
      <text class="t-xs t-muted" x="400" y="246">yeni paragraflar eklenir</text>

      <text class="t-xs t-b t-start" x="20" y="150">IRCoT ayarları</text>
      <text class="t-xs t-muted t-start" x="20" y="168">K = 2, 4, 6 ya da 8</text>
      <text class="t-xs t-muted t-start" x="20" y="184">en fazla 8 adım</text>
      <text class="t-xs t-muted t-start" x="20" y="200">en fazla 15 paragraf</text>
      <text class="t-xs t-muted t-start" x="20" y="216">getirici: BM25</text>
    </svg>
  </DiagramFrame>
</template>
