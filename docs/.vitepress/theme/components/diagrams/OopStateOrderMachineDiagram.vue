<template>
  <DiagramFrame caption="Siparişin durum makinesi. Kutular aşamaları, oklar izin verilen geçişleri ve onları yapan metotları gösterir. Ürün yalnızca hazırlanırken eklenir, iptal yalnızca hazırlanırken yapılır. Teslim edildi ve iptal edildi aşamalarından çıkan ok yoktur. Şemada olmayan her geçiş kodda bir InvalidOperationException olur.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="ope8-title ope8-desc">
      <title id="ope8-title">Siparis sınıfının durum makinesi</title>
      <desc id="ope8-desc">Başlangıç noktasından Hazirlaniyor kutusuna ok. Hazirlaniyor kutusunun üstünde UrunEkle yazan kendine dönen bir ok. Hazirlaniyor kutusundan KargoyaVer okuyla Kargoda kutusuna, oradan TeslimEt okuyla TeslimEdildi kutusuna geçiliyor. Hazirlaniyor kutusundan aşağı IptalEt okuyla IptalEdildi kutusuna geçiliyor. Sağ altta, şemada olmayan geçişlerin InvalidOperationException olduğunu söyleyen not ve iki örnek.</desc>
      <defs>
        <marker id="ope8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <circle class="dot-accent" cx="40" cy="110" r="7" />
      <path class="l" d="M47 110 H76" marker-end="url(#ope8-ah)" />

      <path class="l" d="M135 85 C135 40, 195 40, 195 81" marker-end="url(#ope8-ah)" />
      <text class="t-xs t-mono" x="165" y="30">UrunEkle()</text>

      <rect class="n-accent" x="80" y="85" width="170" height="50" rx="8" />
      <text class="t-sm t-mono t-b t-on-accent" x="165" y="110">Hazirlaniyor</text>

      <path class="l" d="M250 110 H316" marker-end="url(#ope8-ah)" />
      <text class="t-xs t-mono" x="285" y="70">KargoyaVer()</text>
      <text class="t-xs t-muted" x="285" y="152">en az 1 ürün</text>

      <rect class="n-info" x="320" y="85" width="150" height="50" rx="8" />
      <text class="t-sm t-mono t-b t-on-info" x="395" y="110">Kargoda</text>

      <path class="l" d="M470 110 H536" marker-end="url(#ope8-ah)" />
      <text class="t-xs t-mono" x="505" y="70">TeslimEt()</text>

      <rect class="n-tip" x="540" y="85" width="160" height="50" rx="8" />
      <text class="t-sm t-mono t-b t-on-tip" x="620" y="110">TeslimEdildi</text>

      <path class="l" d="M165 135 V206" marker-end="url(#ope8-ah)" />
      <text class="t-xs t-mono t-start" x="175" y="172">IptalEt()</text>

      <rect class="n-warn" x="80" y="210" width="170" height="50" rx="8" />
      <text class="t-sm t-mono t-b t-on-warn" x="165" y="235">IptalEdildi</text>

      <rect class="n-ghost" x="320" y="186" width="380" height="86" rx="8" />
      <text class="t-xs t-b" x="510" y="204">şemada olmayan geçiş: InvalidOperationException</text>
      <text class="t-xs t-mono t-danger" x="510" y="228">Kargoda iken UrunEkle()</text>
      <text class="t-xs t-mono t-danger" x="510" y="250">TeslimEdildi iken IptalEt()</text>
    </svg>
  </DiagramFrame>
</template>
