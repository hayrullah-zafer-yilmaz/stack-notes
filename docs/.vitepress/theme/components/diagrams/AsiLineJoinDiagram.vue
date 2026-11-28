<template>
  <DiagramFrame caption="İkinci satır ( ile başladığı için önceki satırın devamı olarak okunabilir: b(…) bir fonksiyon çağrısıdır ve dilbilgisine uyar. Hata olmadığından ASI devreye girmez, iki satır tek deyim olur. Aynı tehlike satır başındaki [, ` (şablon), +, - ve / işaretleri için de geçerlidir.">
    <svg viewBox="0 0 720 318" role="img" aria-labelledby="d5-title d5-desc">
      <title id="d5-title">Parantezle başlayan satır önceki satıra bağlanır</title>
      <desc id="d5-desc">Üstte iki satır kod: const toplam = a + b ve altında (sonuc || varsayilan).goster(). Ok, ikinci satırın ( ile başladığı için önceki satırın devamı sayıldığını ve noktalı virgül eklenmediğini belirtir. Ortada motorun gördüğü tek satır vardır: const toplam = a + b(sonuc || varsayilan).goster(), sonucu TypeError: b is not a function. En altta satır başında tehlikeli altı işaret listelenir: ( çağrı, [ özellik erişimi, ` etiketli şablon, + toplama, - çıkarma, / bölme.</desc>
      <defs>
        <marker id="d5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b t-start" x="30" y="20">Yazdığınız (iki satır)</text>
      <rect class="n-plain" x="20" y="32" width="680" height="60" rx="6" />
      <text class="t-sm t-mono t-start" x="40" y="52">const toplam = a + b</text>
      <text class="t-sm t-mono t-start" x="40" y="74"><tspan class="t-warn t-b">(</tspan>sonuc || varsayilan).goster()</text>

      <path class="l-warn" d="M200 92 V130" marker-end="url(#d5-ah)" />
      <text class="t-sm t-warn t-start" x="214" y="111">( önceki satırın devamı olabilir: hata yok, ; eklenmez</text>

      <text class="t-b t-start" x="30" y="148">Motorun gördüğü (tek deyim)</text>
      <rect class="n-danger" x="20" y="160" width="680" height="44" rx="6" />
      <text class="t-sm t-mono t-start t-on-danger" x="40" y="182">const toplam = a + b(sonuc || varsayilan).goster()</text>
      <text class="t-xs t-b t-end t-on-danger" x="684" y="182">TypeError: b is not a function</text>

      <text class="t-b t-start" x="30" y="232">Satır başında tehlikeli olan altı işaret</text>

      <rect class="n-warn" x="28" y="246" width="104" height="58" rx="6" />
      <text class="t-lg t-mono t-on-warn" x="80" y="266">(</text>
      <text class="t-xs t-on-warn" x="80" y="290">çağrı</text>

      <rect class="n-warn" x="140" y="246" width="104" height="58" rx="6" />
      <text class="t-lg t-mono t-on-warn" x="192" y="266">[</text>
      <text class="t-xs t-on-warn" x="192" y="290">özellik erişimi</text>

      <rect class="n-warn" x="252" y="246" width="104" height="58" rx="6" />
      <text class="t-lg t-mono t-on-warn" x="304" y="266">`</text>
      <text class="t-xs t-on-warn" x="304" y="290">etiketli şablon</text>

      <rect class="n-warn" x="364" y="246" width="104" height="58" rx="6" />
      <text class="t-lg t-mono t-on-warn" x="416" y="266">+</text>
      <text class="t-xs t-on-warn" x="416" y="290">toplama</text>

      <rect class="n-warn" x="476" y="246" width="104" height="58" rx="6" />
      <text class="t-lg t-mono t-on-warn" x="528" y="266">-</text>
      <text class="t-xs t-on-warn" x="528" y="290">çıkarma</text>

      <rect class="n-warn" x="588" y="246" width="104" height="58" rx="6" />
      <text class="t-lg t-mono t-on-warn" x="640" y="266">/</text>
      <text class="t-xs t-on-warn" x="640" y="290">bölme</text>
    </svg>
  </DiagramFrame>
</template>
