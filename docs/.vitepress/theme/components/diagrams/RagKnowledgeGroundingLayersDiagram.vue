<template>
  <DiagramFrame caption="Bilgiye dayandırmanın katmanları. İlk üç katman modelden istenir: kapsamı ve bilmiyorum demeyi talimatla belirlemek, önce alıntı yaptırmak, her iddiaya atıf istemek. Dördüncü katman modelin dışında, kodla yapılır: alıntıların belgede birebir geçtiğini ve atıfların geçerli olduğunu denetlemek. Beşinci katman bütün bunların işe yarayıp yaramadığını bir test kümesinde ölçmektir. Üst katmanlar olasılıklıdır; alt katmanlar onları doğrular.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r01k-title r01k-desc">
      <title id="r01k-title">Talimattan ölçüme: dayandırma katmanları</title>
      <desc id="r01k-desc">Üst üste beş yatay şerit. Soldaki sütun her şeridi kimin yaptığını söyler: ilk üçü model, dördüncüsü kod, beşincisi değerlendirme. Şeritler: talimat, alıntı, atıf, kod denetimi ve ölçüm; her birinin yanında kısa bir açıklama vardır.</desc>

      <text class="t-xs t-muted" x="55" y="85">model</text>
      <path class="l l-thin" d="M100 22 V148" />
      <text class="t-xs t-muted" x="55" y="177">kod</text>
      <text class="t-xs t-muted" x="55" y="223">değerlendirme</text>

      <rect class="n-accent" x="120" y="20" width="590" height="38" rx="6" />
      <text class="t-sm t-b t-on-accent t-start" x="136" y="39">1. Talimat</text>
      <text class="t-xs t-on-accent t-start" x="290" y="39">yalnızca belgeler; yoksa sabit bir "bilgi yok" ifadesi</text>

      <rect class="n-accent" x="120" y="66" width="590" height="38" rx="6" />
      <text class="t-sm t-b t-on-accent t-start" x="136" y="85">2. Alıntı</text>
      <text class="t-xs t-on-accent t-start" x="290" y="85">önce ilgili cümleleri olduğu gibi alıntıla, sonra cevapla</text>

      <rect class="n-accent" x="120" y="112" width="590" height="38" rx="6" />
      <text class="t-sm t-b t-on-accent t-start" x="136" y="131">3. Atıf</text>
      <text class="t-xs t-on-accent t-start" x="290" y="131">her iddianın yanına dayandığı belgenin numarası</text>

      <rect class="n-info" x="120" y="158" width="590" height="38" rx="6" />
      <text class="t-sm t-b t-on-info t-start" x="136" y="177">4. Kod denetimi</text>
      <text class="t-xs t-on-info t-start" x="290" y="177">alıntı belgede birebir var mı, atıf geçerli mi?</text>

      <rect class="n-tip" x="120" y="204" width="590" height="38" rx="6" />
      <text class="t-sm t-b t-on-tip t-start" x="136" y="223">5. Ölçüm</text>
      <text class="t-xs t-on-tip t-start" x="290" y="223">dayanaklılık ve gereksiz ret oranı, test kümesinde</text>
    </svg>
  </DiagramFrame>
</template>
