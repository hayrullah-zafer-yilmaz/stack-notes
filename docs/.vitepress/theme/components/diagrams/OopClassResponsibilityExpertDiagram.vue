<template>
  <DiagramFrame caption="Bilgi uzmanı ilkesiyle bir sorumluluğun sahibini bulmak. Gecikme cezası için son teslim günü ve ceza kuralı gerekir. OduncMasasi bu bilgiyi başkasından sormak, Uye ise tarihleri hiç bilmediği için başkasına sormak zorundadır. Bilgiye zaten sahip olan Odunc, sorumluluğun doğal sahibidir.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="c322b-title c322b-desc">
      <title id="c322b-title">Gecikme cezasını kim hesaplamalı?</title>
      <desc id="c322b-desc">Üstte soru kutusu: gecikme cezasını kim hesaplamalı; gereken bilgi son teslim günü, iade günü ve günlük ceza. Altta üç aday var. OduncMasasi son günü Odunc nesnesinden sormak zorunda, uygun değil. Uye ödünçleri tutar ama tarihleri bilmez, uygun değil. Odunc son günü ve ceza kuralını bilir, bilgi uzmanıdır; sorudan ona kalın bir ok iner.</desc>
      <defs>
        <marker id="c322b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="150" y="20" width="420" height="64" rx="6" />
      <text class="t-sm t-b t-on-accent" x="360" y="42">Gecikme cezasını kim hesaplamalı?</text>
      <text class="t-xs t-on-accent" x="360" y="66">gereken bilgi: son teslim günü, iade günü, günlük ceza</text>

      <path class="l l-thin l-dash" d="M250 84 L125 150" />
      <path class="l l-thin l-dash" d="M360 84 V150" />
      <path class="l-tip" d="M470 84 L590 146" marker-end="url(#c322b-ah)" />

      <rect class="n-plain" x="20" y="150" width="210" height="100" rx="6" />
      <text class="t-sm t-b t-mono" x="125" y="172">OduncMasasi</text>
      <text class="t-xs" x="125" y="196">son günü bilmez,</text>
      <text class="t-xs" x="125" y="214">Odunc'tan sormak zorunda</text>
      <text class="t-xs t-b t-danger" x="125" y="236">✗ uygun değil</text>

      <rect class="n-plain" x="255" y="150" width="210" height="100" rx="6" />
      <text class="t-sm t-b t-mono" x="360" y="172">Uye</text>
      <text class="t-xs" x="360" y="196">ödünçleri tutar,</text>
      <text class="t-xs" x="360" y="214">ama tarihleri bilmez</text>
      <text class="t-xs t-b t-danger" x="360" y="236">✗ uygun değil</text>

      <rect class="n-tip" x="490" y="150" width="210" height="100" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="595" y="172">Odunc</text>
      <text class="t-xs t-on-tip" x="595" y="196">son günü ve</text>
      <text class="t-xs t-on-tip" x="595" y="214">ceza kuralını bilir</text>
      <text class="t-xs t-b t-on-tip" x="595" y="236">✓ bilgi uzmanı</text>
    </svg>
  </DiagramFrame>
</template>
