<template>
  <DiagramFrame caption="Form doğrulama örneği. Solda JavaScript'ten önceki durum: her kontrol için form sunucuya gider ve yeni bir sayfa döner. Sağda JavaScript ile: hata tarayıcıda anında yakalanır, sunucuya yalnızca geçerli veri gider.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="rt-title rt-desc">
      <title id="rt-title">Sunucu gidiş-dönüşü ile istemci tarafı doğrulama karşılaştırması</title>
      <desc id="rt-desc">Sol panel: tarayıcı formu sunucuya gönderir, sunucudaki CGI betiği hatayı bulur ve yeni bir hata sayfası döndürür. Sağ panel: tarayıcıdaki JavaScript hatayı anında gösterir, sunucuya yalnızca geçerli form gönderilir.</desc>
      <defs>
        <marker id="rt-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="rt-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="rt-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="14" width="330" height="282" rx="10" />
      <text class="t-b" x="185" y="38">1995: JavaScript'ten önce</text>

      <rect class="n" x="60" y="60" width="250" height="56" rx="6" />
      <text class="t-b" x="185" y="80">Tarayıcı</text>
      <text class="t-sm t-muted" x="185" y="100">Kullanıcı formu doldurur</text>

      <path class="l" d="M110 116 V198" marker-end="url(#rt-ah)" />
      <text class="t-sm t-start" x="118" y="146">1. Form gönderilir</text>

      <path class="l-danger" d="M260 198 V118" marker-end="url(#rt-ah-danger)" />
      <text class="t-sm t-end t-danger" x="252" y="174">2. Hata sayfası döner</text>

      <rect class="n-strong" x="60" y="200" width="250" height="56" rx="6" />
      <text class="t-b" x="185" y="220">Sunucu</text>
      <text class="t-sm t-muted" x="185" y="240">CGI betiği (Perl, C) kontrol eder</text>

      <text class="t-xs t-muted" x="185" y="278">Her kontrol: ağ gidiş-dönüşü + yeni sayfa</text>

      <rect class="n-ghost" x="370" y="14" width="330" height="282" rx="10" />
      <text class="t-b" x="535" y="38">1996 ve sonrası: JavaScript ile</text>

      <rect class="n-accent" x="390" y="60" width="290" height="100" rx="6" />
      <text class="t-b t-on-accent" x="535" y="80">Tarayıcı + JavaScript</text>
      <rect class="n-plain" x="410" y="98" width="250" height="46" rx="6" />
      <text class="t-sm" x="535" y="114">E-posta adresi geçersiz!</text>
      <text class="t-xs t-tip" x="535" y="132">Anında, ağ kullanılmadan</text>

      <path class="l-tip" d="M535 160 V198" marker-end="url(#rt-ah-tip)" />
      <text class="t-sm t-start" x="545" y="180">Yalnızca geçerli form</text>

      <rect class="n-strong" x="390" y="200" width="290" height="56" rx="6" />
      <text class="t-b" x="535" y="220">Sunucu</text>
      <text class="t-sm t-muted" x="535" y="240">Kaydeder (yine de doğrular)</text>

      <text class="t-xs t-muted" x="535" y="278">Daha az istek, daha hızlı geri bildirim</text>
    </svg>
  </DiagramFrame>
</template>
