<template>
  <DiagramFrame caption="Ortalama vektör ile parça başına vektör. Yardım belgesinin üç parçası kargo, iade ve ödeme yönlerine bakar; ortalamaları bu üç yönün arasına düşer ve iade sorgusuyla benzerliği 0,58'e iner. Parça başına aramada iade parçası sorguyla birebir aynı yöndedir (1,00). Tek parçalı değişim belgesi ise 0,95 alır. Ortalamaya göre değişim belgesi, parça başına aramaya göre yardım belgesi öne geçer. Sayılar sayfadaki koddan alındı.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vca23-title vca23-desc">
      <title id="vca23-title">Parça vektörlerinin ortalaması cevabı seyreltir</title>
      <desc id="vca23-desc">Solda yardım belgesinin üç parçası: kargo, iade ve ödeme; ortadaki iade parçası vurgulu. İki yol ayrılır. Üst yolda parçaların ortalaması alınır ve iade sorgusuyla benzerlik 0,58 çıkar. Alt yolda her parça ayrı karşılaştırılır ve en iyi parça 1,00 alır. Sağda bir sıralama tablosu: ortalamaya göre değişim belgesi 0,95 ile birinci, yardım 0,58 ile ikinci; parça başına aramada yardım 1,00 ile birinci, değişim 0,95 ile ikinci.</desc>
      <defs>
        <marker id="vca23-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="100" y="22">"yardım" belgesi</text>
      <rect class="n" x="30" y="40" width="140" height="40" rx="4" />
      <text class="t-sm" x="100" y="60">kargo parçası</text>
      <rect class="n-tip" x="30" y="90" width="140" height="40" rx="4" />
      <text class="t-sm t-b t-on-tip" x="100" y="110">iade parçası</text>
      <rect class="n" x="30" y="140" width="140" height="40" rx="4" />
      <text class="t-sm" x="100" y="160">ödeme parçası</text>

      <path class="l" d="M170 110 H200 V64 H232" marker-end="url(#vca23-ah)" />
      <path class="l" d="M170 110 H200 V156 H232" marker-end="url(#vca23-ah)" />

      <rect class="n-warn" x="236" y="40" width="190" height="48" rx="6" />
      <text class="t-xs t-b t-on-warn" x="331" y="56">üç vektörün ortalaması</text>
      <text class="t-sm t-mono t-on-warn" x="331" y="76">sorguyla: 0,58</text>
      <rect class="n-tip" x="236" y="132" width="190" height="48" rx="6" />
      <text class="t-xs t-b t-on-tip" x="331" y="148">her parça ayrı, en iyisi</text>
      <text class="t-sm t-mono t-on-tip" x="331" y="168">sorguyla: 1,00</text>

      <rect class="n" x="470" y="36" width="230" height="156" rx="8" />
      <text class="t-xs t-b" x="585" y="58">"iade nasıl yapılır" sıralaması</text>
      <text class="t-xs t-warn t-start" x="486" y="84">ortalamaya göre:</text>
      <text class="t-xs t-mono t-start" x="496" y="102">1. değişim  0,95</text>
      <text class="t-xs t-mono t-start" x="496" y="118">2. yardım   0,58</text>
      <text class="t-xs t-tip t-start" x="486" y="142">parça başına:</text>
      <text class="t-xs t-mono t-start" x="496" y="160">1. yardım   1,00</text>
      <text class="t-xs t-mono t-start" x="496" y="176">2. değişim  0,95</text>

      <rect class="n-info" x="30" y="214" width="670" height="64" rx="6" />
      <text class="t-sm t-b t-on-info" x="365" y="234">ortalama, belgenin genel konusunu verir; parça başına arama, net cevabı bulur</text>
      <text class="t-xs t-on-info" x="365" y="258">"değişim" belgesi: tek parça, iade ve kargo birlikte, her iki yolda da 0,95</text>
    </svg>
  </DiagramFrame>
</template>
