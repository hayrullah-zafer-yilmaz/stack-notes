<template>
  <DiagramFrame caption="Yapıcı zincirleme. new Dikdortgen() parametresiz yapıcıya girer; o this(1) ile kare yapıcısına, kare yapıcısı da this(kenar, kenar) ile asıl yapıcıya devreder. Gövdeler ise ters sırada çalışır: önce asıl yapıcı doğrulayıp değerleri atar, sonra kare yapıcısının, en son parametresiz yapıcının gövdesi çalışır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="ope3-title ope3-desc">
      <title id="ope3-title">Dikdortgen yapıcılarının zincirlenmesi ve gövdelerin çalışma sırası</title>
      <desc id="ope3-desc">Solda yukarıdan aşağı üç yapıcı: Dikdortgen(), Dikdortgen(double kenar) ve Dikdortgen(double en, double boy). Aralarındaki aşağı oklarda this(1) ve this(kenar, kenar) yazıyor. Sağda aşağıdan yukarı üç gövde: 1 asıl yapıcının gövdesi, 2 kare yapıcısının gövdesi, 3 parametresiz yapıcının gövdesi. Sağdaki oklar yukarı doğrudur.</desc>
      <defs>
        <marker id="ope3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="ope3-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-muted" x="180" y="16">çağrı zinciri: aşağı doğru</text>
      <text class="t-sm t-b t-muted" x="555" y="16">gövdeler: yukarı doğru</text>

      <rect class="n" x="30" y="36" width="300" height="50" rx="6" />
      <text class="t-sm t-mono t-b" x="180" y="54">Dikdortgen()</text>
      <text class="t-xs t-muted" x="180" y="73">new Dikdortgen() buraya girer</text>

      <path class="l" d="M180 86 V122" marker-end="url(#ope3-ah)" />
      <text class="t-xs t-mono t-start" x="192" y="104">this(1)</text>

      <rect class="n" x="30" y="126" width="300" height="50" rx="6" />
      <text class="t-sm t-mono t-b" x="180" y="144">Dikdortgen(double kenar)</text>
      <text class="t-xs t-muted" x="180" y="163">kare</text>

      <path class="l" d="M180 176 V212" marker-end="url(#ope3-ah)" />
      <text class="t-xs t-mono t-start" x="192" y="194">this(kenar, kenar)</text>

      <rect class="n-accent" x="30" y="216" width="300" height="50" rx="6" />
      <text class="t-sm t-mono t-b t-on-accent" x="180" y="234">Dikdortgen(double en, double boy)</text>
      <text class="t-xs t-on-accent" x="180" y="253">asıl yapıcı</text>

      <path class="l l-thin l-dash" d="M330 61 H420" />
      <path class="l l-thin l-dash" d="M330 151 H420" />
      <path class="l l-thin l-dash" d="M330 241 H420" />

      <rect class="n" x="420" y="36" width="270" height="50" rx="6" />
      <text class="t-sm" x="555" y="61">3) parametresiz yapıcının gövdesi</text>

      <rect class="n" x="420" y="126" width="270" height="50" rx="6" />
      <text class="t-sm" x="555" y="151">2) kare yapıcısının gövdesi</text>

      <rect class="n-tip" x="420" y="216" width="270" height="50" rx="6" />
      <text class="t-sm t-b t-on-tip" x="555" y="234">1) asıl yapıcının gövdesi</text>
      <text class="t-xs t-on-tip" x="555" y="253">doğrula, En ve Boy ata</text>

      <path class="l-tip" d="M555 216 V180" marker-end="url(#ope3-aht)" />
      <path class="l-tip" d="M555 126 V90" marker-end="url(#ope3-aht)" />
    </svg>
  </DiagramFrame>
</template>
