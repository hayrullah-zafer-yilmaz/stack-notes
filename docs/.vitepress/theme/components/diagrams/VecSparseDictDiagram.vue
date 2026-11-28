<template>
  <DiagramFrame caption="b2 belgesinin TF-IDF vektörü iki biçimde. Üstte tam liste: 17 sayının 12'si sıfır. Altta seyrek biçim: yalnızca sıfır olmayan 5 değer, indisleriyle birlikte saklanır. Gerçek bir derlemde tam liste 100.000 sayıyı geçebilir, seyrek biçim ise belgedeki farklı sözcük sayısı kadar kalır. Hücrelerdeki değerlerin başındaki 0 yer kazanmak için atıldı.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="vca11-title vca11-desc">
      <title id="vca11-title">Tam liste ile indis ve ağırlık sözlüğü</title>
      <desc id="vca11-desc">Üstte 0'dan 16'ya numaralı on yedi hücrelik bir şerit. 3, 6, 7, 8 ve 15 numaralı hücreler dolu ve üstlerinde gecikti, iade, istiyorum, kargo ve ve sözcükleri yazar; diğer hücrelerde sıfır var. Aşağı doğru bir ok, yalnızca beş indis ve ağırlık çiftinden oluşan bir satıra gider: 3: 0,277, 6: 0,139, 7: 0,277, 8: 0,139, 15: 0,058.</desc>
      <defs>
        <marker id="vca11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="26" y="22">Tam liste: 17 sayı, çoğu 0</text>
      <rect class="n" x="26" y="64" width="38" height="32" rx="3" />
      <text class="t-xs t-mono t-muted" x="45" y="80">0</text>
      <text class="t-xs t-mono t-muted" x="45" y="108">0</text>
      <rect class="n" x="66" y="64" width="38" height="32" rx="3" />
      <text class="t-xs t-mono t-muted" x="85" y="80">0</text>
      <text class="t-xs t-mono t-muted" x="85" y="108">1</text>
      <rect class="n" x="106" y="64" width="38" height="32" rx="3" />
      <text class="t-xs t-mono t-muted" x="125" y="80">0</text>
      <text class="t-xs t-mono t-muted" x="125" y="108">2</text>
      <rect class="n-info" x="146" y="64" width="38" height="32" rx="3" />
      <text class="t-xs t-mono t-on-info" x="165" y="80">,277</text>
      <text class="t-xs t-mono t-muted" x="165" y="108">3</text>
      <rect class="n" x="186" y="64" width="38" height="32" rx="3" />
      <text class="t-xs t-mono t-muted" x="205" y="80">0</text>
      <text class="t-xs t-mono t-muted" x="205" y="108">4</text>
      <rect class="n" x="226" y="64" width="38" height="32" rx="3" />
      <text class="t-xs t-mono t-muted" x="245" y="80">0</text>
      <text class="t-xs t-mono t-muted" x="245" y="108">5</text>
      <rect class="n-info" x="266" y="64" width="38" height="32" rx="3" />
      <text class="t-xs t-mono t-on-info" x="285" y="80">,139</text>
      <text class="t-xs t-mono t-muted" x="285" y="108">6</text>
      <rect class="n-info" x="306" y="64" width="38" height="32" rx="3" />
      <text class="t-xs t-mono t-on-info" x="325" y="80">,277</text>
      <text class="t-xs t-mono t-muted" x="325" y="108">7</text>
      <rect class="n-info" x="346" y="64" width="38" height="32" rx="3" />
      <text class="t-xs t-mono t-on-info" x="365" y="80">,139</text>
      <text class="t-xs t-mono t-muted" x="365" y="108">8</text>
      <rect class="n" x="386" y="64" width="38" height="32" rx="3" />
      <text class="t-xs t-mono t-muted" x="405" y="80">0</text>
      <text class="t-xs t-mono t-muted" x="405" y="108">9</text>
      <rect class="n" x="426" y="64" width="38" height="32" rx="3" />
      <text class="t-xs t-mono t-muted" x="445" y="80">0</text>
      <text class="t-xs t-mono t-muted" x="445" y="108">10</text>
      <rect class="n" x="466" y="64" width="38" height="32" rx="3" />
      <text class="t-xs t-mono t-muted" x="485" y="80">0</text>
      <text class="t-xs t-mono t-muted" x="485" y="108">11</text>
      <rect class="n" x="506" y="64" width="38" height="32" rx="3" />
      <text class="t-xs t-mono t-muted" x="525" y="80">0</text>
      <text class="t-xs t-mono t-muted" x="525" y="108">12</text>
      <rect class="n" x="546" y="64" width="38" height="32" rx="3" />
      <text class="t-xs t-mono t-muted" x="565" y="80">0</text>
      <text class="t-xs t-mono t-muted" x="565" y="108">13</text>
      <rect class="n" x="586" y="64" width="38" height="32" rx="3" />
      <text class="t-xs t-mono t-muted" x="605" y="80">0</text>
      <text class="t-xs t-mono t-muted" x="605" y="108">14</text>
      <rect class="n-info" x="626" y="64" width="38" height="32" rx="3" />
      <text class="t-xs t-mono t-on-info" x="645" y="80">,058</text>
      <text class="t-xs t-mono t-muted" x="645" y="108">15</text>
      <rect class="n" x="666" y="64" width="38" height="32" rx="3" />
      <text class="t-xs t-mono t-muted" x="685" y="80">0</text>
      <text class="t-xs t-mono t-muted" x="685" y="108">16</text>
      <text class="t-xs t-info" x="165" y="50">gecikti</text>
      <text class="t-xs t-info" x="285" y="50">iade</text>
      <text class="t-xs t-info" x="325" y="36">istiyorum</text>
      <text class="t-xs t-info" x="365" y="50">kargo</text>
      <text class="t-xs t-info" x="645" y="50">ve</text>

      <path class="l" d="M360 120 V164" marker-end="url(#vca11-ah)" />
      <text class="t-xs t-muted t-start" x="372" y="142">sıfırları at, indisleri sakla</text>

      <rect class="n-accent" x="95" y="176" width="100" height="40" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="145" y="196">3: 0,277</text>
      <rect class="n-accent" x="205" y="176" width="100" height="40" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="255" y="196">6: 0,139</text>
      <rect class="n-accent" x="315" y="176" width="100" height="40" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="365" y="196">7: 0,277</text>
      <rect class="n-accent" x="425" y="176" width="100" height="40" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="475" y="196">8: 0,139</text>
      <rect class="n-accent" x="535" y="176" width="100" height="40" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="585" y="196">15: 0,058</text>
      <text class="t-sm t-b" x="360" y="238">Seyrek biçim: 5 indis–ağırlık çifti</text>
    </svg>
  </DiagramFrame>
</template>
