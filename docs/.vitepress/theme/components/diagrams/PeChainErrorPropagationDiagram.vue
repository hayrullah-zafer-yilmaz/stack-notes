<template>
  <DiagramFrame caption="Zincirde bir adımın hatası sonraki adımlara taşınır. E-postada TR-55120 yazarken birinci adım TR-55210 çıkarırsa, kapısız bir zincirde bu numara taslağa girer ve müşteriye yanlış bilgi gider. Kapılı zincirde ise numaranın e-postada geçip geçmediği denetlenir ve hata ilk adımda yakalanır.">
    <svg viewBox="0 0 720 222" role="img" aria-labelledby="pef9-title pef9-desc">
      <title id="pef9-title">Zincirde hatanın yayılması ve kapıyla durdurulması</title>
      <desc id="pef9-desc">Üst satır kapısız zinciri gösterir: birinci adım yanlış sipariş numarası TR-55210'u çıkarır, ikinci adım bu numarayı cevaba koyar, üçüncü adımda müşteri yanlış bilgi alır. Alt satır kapılı zinciri gösterir: aynı yanlış numara bir kapıya gelir, kapı numaranın e-postada geçmediğini görür ve zincir durur.</desc>
      <defs>
        <marker id="pef9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="60">Kapısız</text>
      <rect class="n-danger" x="110" y="30" width="170" height="60" rx="6" />
      <text class="t-xs t-on-danger" x="195" y="48">Adım 1: çıkar</text>
      <text class="t-sm t-mono t-on-danger" x="195" y="70">TR-55210</text>
      <path class="l" d="M280 60 H308" marker-end="url(#pef9-ah)" />
      <rect class="n-danger" x="310" y="30" width="170" height="60" rx="6" />
      <text class="t-xs t-on-danger" x="395" y="48">Adım 2: taslak</text>
      <text class="t-xs t-on-danger" x="395" y="70">numara cevaba girer</text>
      <path class="l" d="M480 60 H508" marker-end="url(#pef9-ah)" />
      <rect class="n-danger" x="510" y="30" width="190" height="60" rx="6" />
      <text class="t-xs t-on-danger" x="605" y="48">Adım 3: gönder</text>
      <text class="t-xs t-on-danger" x="605" y="70">müşteri yanlış bilgi alır</text>

      <path class="l l-thin l-dash" d="M20 110 H700" />

      <text class="t-sm t-b t-start" x="20" y="160">Kapılı</text>
      <rect class="n-danger" x="110" y="130" width="170" height="60" rx="6" />
      <text class="t-xs t-on-danger" x="195" y="148">Adım 1: çıkar</text>
      <text class="t-sm t-mono t-on-danger" x="195" y="170">TR-55210</text>
      <path class="l" d="M280 160 H318" marker-end="url(#pef9-ah)" />
      <polygon class="n-warn" points="350,128 382,160 350,192 318,160" />
      <text class="t-xs t-on-warn" x="350" y="160">kapı</text>
      <path class="l" d="M382 160 H418" marker-end="url(#pef9-ah)" />
      <text class="t-xs t-muted" x="400" y="148">yok</text>
      <rect class="n-tip" x="420" y="130" width="280" height="60" rx="6" />
      <text class="t-sm t-b t-on-tip" x="560" y="150">Zincir durur</text>
      <text class="t-xs t-on-tip" x="560" y="172">numara e-postada yok; adım yeniden sorulur</text>
      <text class="t-xs t-muted" x="350" y="208">numara e-postada geçiyor mu?</text>
    </svg>
  </DiagramFrame>
</template>
