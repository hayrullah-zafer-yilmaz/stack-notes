<template>
  <DiagramFrame caption="Modele giden metnin bir kısmını siz yazarsınız, bir kısmı dışarıdan gelir. Kullanıcının yazdığı mesaj, yapıştırdığı belgeler, web sayfaları ve e-postalar güvenilmeyen girdidir. Hepsi aynı token dizisinde buluştuğu için model sınırı kendi başına koruyamaz; sınırı modelin önünde (ayırma, temizleme) ve arkasında (çıktı doğrulama, izinler) kod korur.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="pea11-title pea11-desc">
      <title id="pea11-title">Güvenilen ve güvenilmeyen girdi</title>
      <desc id="pea11-desc">Solda iki bölge: üstte güvenilen bölge, geliştirici mesajı ve uygulama kodu; altta güvenilmeyen bölge, kullanıcı mesajı, yapıştırılan belgeler, web sayfaları ve e-postalar. İkisi de ortadaki model kutusuna akar. Modelden çıkan cevap, çıktı doğrulama ve izin denetimi kutusundan geçerek işleme ulaşır.</desc>
      <defs>
        <marker id="pea11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="pea11-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-tip" x="20" y="20" width="250" height="90" rx="6" />
      <text class="t-sm t-b t-on-tip" x="145" y="42">Güvenilen</text>
      <text class="t-xs t-on-tip" x="145" y="66">geliştirici / sistem mesajı</text>
      <text class="t-xs t-on-tip" x="145" y="86">uygulama kodu, şablon</text>

      <rect class="n-danger" x="20" y="130" width="250" height="140" rx="6" />
      <text class="t-sm t-b t-on-danger" x="145" y="152">Güvenilmeyen</text>
      <text class="t-xs t-on-danger" x="145" y="178">kullanıcının yazdığı mesaj</text>
      <text class="t-xs t-on-danger" x="145" y="198">yapıştırılan belgeler, dosyalar</text>
      <text class="t-xs t-on-danger" x="145" y="218">web sayfaları, e-postalar</text>
      <text class="t-xs t-on-danger" x="145" y="238">araç çıktıları</text>

      <rect class="n-info" x="290" y="150" width="90" height="56" rx="6" />
      <text class="t-xs t-b t-on-info" x="335" y="170">ayır,</text>
      <text class="t-xs t-b t-on-info" x="335" y="188">temizle</text>

      <rect class="n-strong" x="400" y="90" width="110" height="80" rx="6" />
      <text class="t-b" x="455" y="122">Model</text>
      <text class="t-xs t-muted" x="455" y="144">tek token dizisi</text>

      <rect class="n-info" x="530" y="90" width="170" height="80" rx="6" />
      <text class="t-xs t-b t-on-info" x="615" y="114">kodda denetim</text>
      <text class="t-xs t-on-info" x="615" y="134">çıktı izinli mi?</text>
      <text class="t-xs t-on-info" x="615" y="152">kullanıcının yetkisi var mı?</text>

      <rect class="n" x="530" y="200" width="170" height="44" rx="6" />
      <text class="t-xs t-b" x="615" y="222">işlem / ekran</text>

      <path class="l" d="M270 65 H330 V112 H396" marker-end="url(#pea11-ah)" />
      <path class="l-danger" d="M270 178 H286" marker-end="url(#pea11-ahd)" />
      <path class="l-danger" d="M380 178 H390 V150 H396" marker-end="url(#pea11-ahd)" />
      <path class="l" d="M510 130 H526" marker-end="url(#pea11-ah)" />
      <path class="l" d="M615 170 V196" marker-end="url(#pea11-ah)" />
    </svg>
  </DiagramFrame>
</template>
