<template>
  <DiagramFrame caption="Kodla süzme. Üst satırda soru E-4012 içeriyor; BM25 iki VPN parçasını da getiriyor, süzme E-4021 parçasını bağlamdan çıkarıyor. Alt satırda soru belgelerde olmayan bir kod içeriyor; BM25 yine iki parça getiriyor, ama süzmeden sonra bağlam boş kalıyor ve hat bu kodun belgelerde olmadığını söyleyebiliyor.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="r07h-title r07h-desc">
      <title id="r07h-title">Sorudaki koda göre aday parçaları süzmek</title>
      <desc id="r07h-desc">İki yatay akış. Üstte E-4012 hatası sorusu, BM25 adayları vpn 1 ve vpn 2, E4012 içerenleri tutan süzme ve yalnızca vpn 1'i içeren bağlam. Altta E-9999 hatası sorusu, aynı iki aday, E9999 içerenleri tutan süzme ve boş bağlam; boş bağlam kodun belgelerde olmadığını söylüyor.</desc>
      <defs>
        <marker id="r07h-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="15" y="30" width="150" height="64" rx="8" />
      <text class="t-xs t-muted" x="90" y="50">soru</text>
      <text class="t-sm t-mono" x="90" y="72">E-4012 hatası</text>
      <path class="l" d="M165 62 H191" marker-end="url(#r07h-ah)" />
      <rect class="n-info" x="195" y="30" width="180" height="64" rx="8" />
      <text class="t-xs t-on-info" x="285" y="46">BM25 adayları</text>
      <text class="t-xs t-mono t-on-info" x="285" y="64">vpn#1 (E-4012)</text>
      <text class="t-xs t-mono t-on-info" x="285" y="80">vpn#2 (E-4021)</text>
      <path class="l-danger" d="M237 80 H333" />
      <path class="l" d="M375 62 H401" marker-end="url(#r07h-ah)" />
      <rect class="n-accent" x="405" y="30" width="140" height="64" rx="8" />
      <text class="t-xs t-on-accent" x="475" y="52">süzme</text>
      <text class="t-xs t-b t-on-accent" x="475" y="72">E4012 içerenler</text>
      <path class="l" d="M545 62 H571" marker-end="url(#r07h-ah)" />
      <rect class="n-tip" x="575" y="30" width="130" height="64" rx="8" />
      <text class="t-xs t-on-tip" x="640" y="52">bağlam</text>
      <text class="t-sm t-b t-mono t-on-tip" x="640" y="72">vpn#1</text>

      <rect class="n" x="15" y="140" width="150" height="64" rx="8" />
      <text class="t-xs t-muted" x="90" y="160">soru</text>
      <text class="t-sm t-mono" x="90" y="182">E-9999 hatası</text>
      <path class="l" d="M165 172 H191" marker-end="url(#r07h-ah)" />
      <rect class="n-info" x="195" y="140" width="180" height="64" rx="8" />
      <text class="t-xs t-on-info" x="285" y="156">BM25 adayları</text>
      <text class="t-xs t-mono t-on-info" x="285" y="174">vpn#1 (E-4012)</text>
      <text class="t-xs t-mono t-on-info" x="285" y="190">vpn#2 (E-4021)</text>
      <path class="l-danger" d="M237 174 H333" />
      <path class="l-danger" d="M237 190 H333" />
      <path class="l" d="M375 172 H401" marker-end="url(#r07h-ah)" />
      <rect class="n-accent" x="405" y="140" width="140" height="64" rx="8" />
      <text class="t-xs t-on-accent" x="475" y="162">süzme</text>
      <text class="t-xs t-b t-on-accent" x="475" y="182">E9999 içerenler</text>
      <path class="l" d="M545 172 H571" marker-end="url(#r07h-ah)" />
      <rect class="n-warn" x="575" y="140" width="130" height="64" rx="8" />
      <text class="t-xs t-on-warn" x="640" y="162">bağlam boş</text>
      <text class="t-xs t-b t-on-warn" x="640" y="182">kod belgelerde yok</text>

      <text class="t-xs t-muted" x="360" y="226">BM25, "e" ve "hatası" terimleriyle iki parçayı da getiriyor; kodun parçada olup olmadığını süzme denetliyor.</text>
    </svg>
  </DiagramFrame>
</template>
