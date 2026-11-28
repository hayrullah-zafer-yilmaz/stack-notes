<template>
  <DiagramFrame caption="Oyuncak örnekteki iki dikkat başlığının ağırlıkları. İkisi de aynı anda üçüncü token'a (“nın”) bakıyor ve kendisi dahil önceki üç token'a ağırlık dağıtıyor. Birinci başlık en çok “ halı” token'ına, ikinci başlık en çok “Kedi” token'ına bakıyor. Vektörler elle seçildi; gerçek modellerde başlıkların ne yaptığı eğitimle ortaya çıkar.">
    <svg viewBox="0 0 720 294" role="img" aria-labelledby="lmc7-title lmc7-desc">
      <title id="lmc7-title">İki dikkat başlığının ağırlıkları</title>
      <desc id="lmc7-desc">İki panel. Solda birinci başlık Kedi'ye 0,20, halı'ya 0,59, nın'a 0,21 ağırlık verir. Sağda ikinci başlık Kedi'ye 0,58, halı'ya 0,25, nın'a 0,17 ağırlık verir.</desc>

      <rect class="n-ghost" x="20" y="16" width="330" height="262" rx="8" />
      <text class="t-sm t-b" x="185" y="38">1. başlık: eki hangi kelimeye bağlı?</text>
      <rect class="n-info" x="60" y="152" width="50" height="44" rx="3" />
      <text class="t-sm t-b" x="85" y="140">0,20</text>
      <rect class="n" x="40" y="206" width="90" height="34" rx="6" />
      <text class="t-sm t-b t-mono" x="85" y="223">"Kedi"</text>
      <rect class="n-accent" x="160" y="66" width="50" height="130" rx="3" />
      <text class="t-sm t-b" x="185" y="54">0,59</text>
      <rect class="n" x="140" y="206" width="90" height="34" rx="6" />
      <text class="t-sm t-b t-mono" x="185" y="223">" halı"</text>
      <rect class="n-info" x="260" y="150" width="50" height="46" rx="3" />
      <text class="t-sm t-b" x="285" y="138">0,21</text>
      <rect class="n-tip" x="240" y="206" width="90" height="34" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="285" y="223">"nın"</text>
      <text class="t-xs t-muted" x="185" y="260">sorgu: "nın" · ağırlıkların toplamı 1</text>
      <path class="l l-thin" d="M35 196 H335" />
      <rect class="n-ghost" x="370" y="16" width="330" height="262" rx="8" />
      <text class="t-sm t-b" x="535" y="38">2. başlık: cümle kimden söz ediyor?</text>
      <rect class="n-accent" x="410" y="68" width="50" height="128" rx="3" />
      <text class="t-sm t-b" x="435" y="56">0,58</text>
      <rect class="n" x="390" y="206" width="90" height="34" rx="6" />
      <text class="t-sm t-b t-mono" x="435" y="223">"Kedi"</text>
      <rect class="n-info" x="510" y="141" width="50" height="55" rx="3" />
      <text class="t-sm t-b" x="535" y="129">0,25</text>
      <rect class="n" x="490" y="206" width="90" height="34" rx="6" />
      <text class="t-sm t-b t-mono" x="535" y="223">" halı"</text>
      <rect class="n-info" x="610" y="159" width="50" height="37" rx="3" />
      <text class="t-sm t-b" x="635" y="147">0,17</text>
      <rect class="n-tip" x="590" y="206" width="90" height="34" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="635" y="223">"nın"</text>
      <text class="t-xs t-muted" x="535" y="260">sorgu: "nın" · ağırlıkların toplamı 1</text>
      <path class="l l-thin" d="M385 196 H685" />
    </svg>
  </DiagramFrame>
</template>
