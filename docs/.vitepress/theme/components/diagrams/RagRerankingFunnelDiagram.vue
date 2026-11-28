<template>
  <DiagramFrame caption="Yeniden sıralayıcılı bir RAG hattında iki ayrı sayı vardır. k, ilk aşamanın getirdiği aday sayısıdır ve duyarlılığı belirler: ilgili parça burada kaçarsa sonra geri gelmez. n, yeniden sıralamadan sonra bağlama giren parça sayısıdır ve token maliyetini ve gürültüyü belirler. Yeniden sıralayıcı, k büyükken n'yi küçük tutmayı sağlar. Sayılar yalnızca bir örnektir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r09a-title r09a-desc">
      <title id="r09a-title">RAG'de getirilen k aday ve bağlama giren n parça</title>
      <desc id="r09a-desc">Soldan sağa beş kutu. Yüz bin parçalık indeks, ilk aşamada BM25 ya da vektör aramasıyla yüz adaya iner. Yeniden sıralayıcı adayları puanlar ve eşik uygular; beş parça kalır, doksan beş aday atılır. Beş parça yaklaşık bin yüz token'lık bağlamı oluşturur ve LLM'e gider.</desc>
      <defs>
        <marker id="r09a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="40" width="130" height="160" rx="8" />
      <text class="t-sm t-b" x="85" y="100">İndeks</text>
      <text class="t-sm" x="85" y="124">100.000 parça</text>
      <text class="t-xs t-muted" x="85" y="146">bütün koleksiyon</text>

      <path class="l" d="M150 120 H186" marker-end="url(#r09a-ah)" />

      <rect class="n-info" x="190" y="60" width="140" height="120" rx="8" />
      <text class="t-sm t-b t-on-info" x="260" y="92">1. aşama</text>
      <text class="t-xs t-on-info" x="260" y="114">BM25 ve/veya vektör</text>
      <text class="t-lg t-on-info" x="260" y="146">k = 100 aday</text>
      <text class="t-xs t-b t-info" x="260" y="44">k: duyarlılık</text>

      <path class="l" d="M330 120 H366" marker-end="url(#r09a-ah)" />

      <rect class="n-accent" x="370" y="75" width="140" height="90" rx="8" />
      <text class="t-sm t-b t-on-accent" x="440" y="98">Yeniden sıralayıcı</text>
      <text class="t-xs t-on-accent" x="440" y="118">puan + eşik</text>
      <text class="t-lg t-on-accent" x="440" y="144">n = 5 parça</text>
      <text class="t-xs t-b t-accent" x="440" y="59">n: bütçe ve gürültü</text>

      <path class="l l-dash" d="M440 165 V191" marker-end="url(#r09a-ah)" />
      <rect class="n-ghost" x="380" y="195" width="120" height="36" rx="8" />
      <text class="t-xs t-muted" x="440" y="213">atılan 95 aday</text>

      <path class="l" d="M510 120 H546" marker-end="url(#r09a-ah)" />

      <rect class="n-tip" x="550" y="85" width="90" height="70" rx="8" />
      <text class="t-sm t-b t-on-tip" x="595" y="106">Bağlam</text>
      <text class="t-xs t-on-tip" x="595" y="124">~1.100</text>
      <text class="t-xs t-on-tip" x="595" y="140">token</text>

      <path class="l" d="M640 120 H656" marker-end="url(#r09a-ah)" />

      <rect class="n" x="660" y="98" width="50" height="44" rx="8" />
      <text class="t-sm t-b" x="685" y="120">LLM</text>

      <text class="t-xs t-danger" x="260" y="204">burada kaçan parça</text>
      <text class="t-xs t-danger" x="260" y="220">geri gelmez</text>
    </svg>
  </DiagramFrame>
</template>
