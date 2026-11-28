<template>
  <DiagramFrame caption="100 milyon vektör, 768 boyut, HNSW grafında M = 32 bağlantı ve vektör başına 200 bayt üst veri varsayımıyla tek kopyanın bellek ihtiyacı. Çubuklar ölçeklidir. float32 vektörler tek bir makinenin kullanılabilir belleğini aşar. Nicemleme vektör payını küçültür, ama graf ve üst veri olduğu gibi kalır: PQ satırında belleğin büyük kısmı artık vektörler değil, onların çevresindeki yapılardır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="vch1-title vch1-desc">
      <title id="vch1-title">100 milyon vektörün bellek bütçesi: float32, int8 ve PQ</title>
      <desc id="vch1-desc">Üç yatay çubuk. float32 satırı: vektörler 307,2 GB, graf 25,6 GB, üst veri 20 GB, toplam 352,8 GB. int8 satırı: vektörler 76,8 GB, toplam 122,4 GB. PQ 64 bayt satırı: vektörler 6,4 GB, toplam 52 GB. Kesikli dikey çizgi, 256 GB'lık bir makinenin yaklaşık 179 GB'lık kullanılabilir belleğini gösterir; yalnızca float32 çubuğu bu çizgiyi aşar.</desc>

      <text class="t-sm t-b t-end" x="140" y="58">float32</text>
      <text class="t-xs t-muted t-end" x="140" y="74">3.072 B/vektör</text>
      <rect class="n-accent" x="150" y="40" width="409.6" height="36" rx="3" />
      <rect class="n-info" x="559.6" y="40" width="34.1" height="36" />
      <rect class="n-tip" x="593.7" y="40" width="26.7" height="36" />
      <text class="t-sm t-on-accent" x="354.8" y="58">vektörler 307,2 GB</text>
      <text class="t-sm t-b t-start" x="628" y="58">352,8 GB</text>

      <text class="t-sm t-b t-end" x="140" y="118">int8</text>
      <text class="t-xs t-muted t-end" x="140" y="134">768 B/vektör</text>
      <rect class="n-accent" x="150" y="100" width="102.4" height="36" rx="3" />
      <rect class="n-info" x="252.4" y="100" width="34.1" height="36" />
      <rect class="n-tip" x="286.5" y="100" width="26.7" height="36" />
      <text class="t-sm t-on-accent" x="201.2" y="118">76,8 GB</text>
      <text class="t-sm t-b t-start" x="321" y="118">122,4 GB</text>

      <text class="t-sm t-b t-end" x="140" y="178">PQ</text>
      <text class="t-xs t-muted t-end" x="140" y="194">64 B/vektör</text>
      <rect class="n-accent" x="150" y="160" width="8.5" height="36" rx="2" />
      <rect class="n-info" x="158.5" y="160" width="34.1" height="36" />
      <rect class="n-tip" x="192.6" y="160" width="26.7" height="36" />
      <text class="t-sm t-b t-start" x="228" y="178">52,0 GB</text>

      <path class="l-warn l-dash" d="M388.9 28 V206" />
      <text class="t-xs t-warn" x="388.9" y="222">bir makinenin kullanılabilir RAM'i ≈ 179 GB</text>

      <rect class="n-accent" x="150" y="252" width="16" height="16" rx="2" />
      <text class="t-sm t-start" x="174" y="260">vektörler</text>
      <rect class="n-info" x="290" y="252" width="16" height="16" rx="2" />
      <text class="t-sm t-start" x="314" y="260">HNSW grafı (25,6 GB)</text>
      <rect class="n-tip" x="490" y="252" width="16" height="16" rx="2" />
      <text class="t-sm t-start" x="514" y="260">üst veri (20 GB)</text>
    </svg>
  </DiagramFrame>
</template>
