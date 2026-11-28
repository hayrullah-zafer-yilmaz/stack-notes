<template>
  <DiagramFrame caption="Yüksek riskli bir alanda cevabın yolu. Getirme yalnızca onaylı kaynaklarda arar; uygun kaynak yoksa sistem cevap uydurmak yerine bilmediğini söyler. Üretilen cevap kodla denetlenir: her cümlenin atfı var mı, atıf verilen kaynak gerçekten var mı, cümledeki sayılar kaynakta geçiyor mu? Denetimden temiz çıkan düşük riskli cevaplar kullanıcıya gider. Sorun bulunan ya da konusu yüksek riskli olan cevaplar önce bir uzmana gider. Uzmanın düzeltmeleri sözlüğü ve test kümesini besler.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r12i-title r12i-desc">
      <title id="r12i-title">Alana özgü RAG'de denetim ve insan incelemesi</title>
      <desc id="r12i-desc">Üst satırda soldan sağa getirme, cevap, denetim ve risk kutuları oklarla bağlıdır; risk kutusundan sağa, kullanıcıya giden bir ok çıkar ve üzerinde "düşük risk, temiz" yazar. Getirmeden aşağı, "kaynak yok, bilmiyorum de" kutusuna bir ok iner. Risk kutusundan aşağı, "yüksek risk ya da sorun" etiketli bir ok uzman incelemesi kutusuna iner. Uzman incelemesinden çıkan bir ok, onay etiketiyle kullanıcı kutusuna gider.</desc>
      <defs>
        <marker id="r12i-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="40" width="130" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="85" y="60">Getirme</text>
      <text class="t-xs t-on-info" x="85" y="80">onaylı kaynaklar</text>
      <path class="l" d="M150 68 H176" marker-end="url(#r12i-ah)" />

      <rect class="n" x="180" y="40" width="110" height="56" rx="8" />
      <text class="t-sm t-b" x="235" y="60">Cevap</text>
      <text class="t-xs t-muted" x="235" y="80">atıflı taslak</text>
      <path class="l" d="M290 68 H316" marker-end="url(#r12i-ah)" />

      <rect class="n-accent" x="320" y="40" width="130" height="56" rx="8" />
      <text class="t-sm t-b t-on-accent" x="385" y="60">Kod denetimi</text>
      <text class="t-xs t-on-accent" x="385" y="80">atıf, sayı, kapsam</text>
      <path class="l" d="M450 68 H476" marker-end="url(#r12i-ah)" />

      <rect class="n" x="480" y="40" width="100" height="56" rx="8" />
      <text class="t-sm t-b" x="530" y="60">Risk</text>
      <text class="t-xs t-muted" x="530" y="80">konu ve sonuç</text>
      <path class="l" d="M580 68 H606" marker-end="url(#r12i-ah)" />
      <text class="t-xs t-b t-tip" x="595" y="28">düşük risk, temiz</text>

      <rect class="n-tip" x="610" y="40" width="90" height="56" rx="8" />
      <text class="t-sm t-b t-on-tip" x="655" y="60">Kullanıcı</text>
      <text class="t-xs t-on-tip" x="655" y="80">atıflarla</text>

      <path class="l" d="M85 96 V166" marker-end="url(#r12i-ah)" />
      <text class="t-xs t-start" x="93" y="132">uygun kaynak yok</text>
      <rect class="n-warn" x="20" y="170" width="150" height="56" rx="8" />
      <text class="t-sm t-b t-on-warn" x="95" y="190">Kaynak yok</text>
      <text class="t-xs t-on-warn" x="95" y="210">"bilmiyorum" de</text>

      <path class="l-danger" d="M530 96 V166" marker-end="url(#r12i-ah)" />
      <text class="t-xs t-b t-danger t-end" x="522" y="132">yüksek risk ya da sorun</text>
      <rect class="n-info" x="460" y="170" width="140" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="530" y="190">Uzman incelemesi</text>
      <text class="t-xs t-on-info" x="530" y="210">onay ya da düzeltme</text>

      <path class="l" d="M600 198 H655 V100" marker-end="url(#r12i-ah)" />
      <text class="t-xs t-start" x="662" y="150">onay</text>

      <text class="t-xs t-muted" x="360" y="248">Uzman düzeltmeleri alan sözlüğünü ve test kümesini besler.</text>
    </svg>
  </DiagramFrame>
</template>
