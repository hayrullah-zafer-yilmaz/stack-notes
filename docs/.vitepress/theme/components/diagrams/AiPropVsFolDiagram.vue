<template>
  <DiagramFrame caption="Önerme mantığı her cümleyi bölünmez bir harf olarak görür; bu yüzden her kişi için ayrı bir kural yazmak gerekir. Birinci dereceden mantık cümlelerin içine girer: nesneleri, yüklemleri ve niceleyicileri ayrı ayrı tanır, tek bir kuralla bütün nesneler hakkında konuşur.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="yzd3-title yzd3-desc">
      <title id="yzd3-title">Önerme mantığı ve birinci dereceden mantık</title>
      <desc id="yzd3-desc">Solda dört atomik önerme (P, Q, R, S) ve iki ayrı kural, P → R ile Q → S. Sağda iki nesne (Sokrates, Platon), iki yüklem (İnsan(x), Ölümlü(x)) ve bütün nesneleri kapsayan tek kural, her x için İnsan(x) → Ölümlü(x).</desc>

      <rect class="n-plain" x="12" y="10" width="340" height="240" rx="10" />
      <text class="t-b" x="182" y="34">Önerme mantığı</text>
      <text class="t-xs t-muted" x="182" y="54">her cümle bölünmez bir harf</text>

      <rect class="n" x="32" y="72" width="145" height="30" rx="5" />
      <text class="t-sm" x="104" y="87">P: Sokrates insan</text>
      <rect class="n" x="187" y="72" width="145" height="30" rx="5" />
      <text class="t-sm" x="259" y="87">Q: Platon insan</text>
      <rect class="n" x="32" y="110" width="145" height="30" rx="5" />
      <text class="t-sm" x="104" y="125">R: Sokrates ölümlü</text>
      <rect class="n" x="187" y="110" width="145" height="30" rx="5" />
      <text class="t-sm" x="259" y="125">S: Platon ölümlü</text>

      <rect class="n-warn" x="32" y="156" width="300" height="50" rx="6" />
      <text class="t-sm t-mono t-on-warn" x="182" y="173">P → R   ve   Q → S</text>
      <text class="t-xs t-on-warn" x="182" y="192">her kişi için ayrı kural gerekir</text>
      <text class="t-xs t-muted" x="182" y="228">1000 kişi → 1000 kural</text>

      <rect class="n-plain" x="368" y="10" width="340" height="240" rx="10" />
      <text class="t-b" x="538" y="34">Birinci dereceden mantık</text>
      <text class="t-xs t-muted" x="538" y="54">nesneler, yüklemler, niceleyiciler</text>

      <rect class="n-info" x="388" y="72" width="145" height="30" rx="5" />
      <text class="t-sm t-on-info" x="460" y="87">Sokrates</text>
      <rect class="n-info" x="543" y="72" width="145" height="30" rx="5" />
      <text class="t-sm t-on-info" x="615" y="87">Platon</text>
      <rect class="n" x="388" y="110" width="145" height="30" rx="5" />
      <text class="t-sm t-mono" x="460" y="125">İnsan(x)</text>
      <rect class="n" x="543" y="110" width="145" height="30" rx="5" />
      <text class="t-sm t-mono" x="615" y="125">Ölümlü(x)</text>

      <rect class="n-accent" x="388" y="156" width="300" height="50" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="538" y="173">∀x (İnsan(x) → Ölümlü(x))</text>
      <text class="t-xs t-on-accent" x="538" y="192">tek kural bütün nesneleri kapsar</text>
      <text class="t-xs t-muted" x="538" y="228">1000 kişi → yine 1 kural</text>
    </svg>
  </DiagramFrame>
</template>
