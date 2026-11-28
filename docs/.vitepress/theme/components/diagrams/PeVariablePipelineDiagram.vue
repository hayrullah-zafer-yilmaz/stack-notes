<template>
  <DiagramFrame caption="Bir değişkenin değeri şablona girmeden önce kaynağına göre ele alınır. Kodun kendi sabitleri güvenilirdir. Veri tabanındaki değerler bir zamanlar dışarıdan gelmiş olabilir. Kullanıcıdan, web'den ya da yüklenen dosyalardan gelen metin güvenilmezdir. Güvenilmeyen her değer doğrulanır, temizlenir ve etiketler arasına alınarak veri olduğu belli edilir. Doldurulan prompt son bir denetimden geçer.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="peb11-title peb11-desc">
      <title id="peb11-title">Bir değişkenin şablona giden yolu</title>
      <desc id="peb11-desc">Solda alt alta üç kaynak: kod ve ayarlar güvenilir, veri tabanı yarı güvenilir, kullanıcı, web ve dosyalar güvenilmez. Kaynaklardan sağa doğru dört adımlı bir hat: doğrula, temizle, etiketle, şablona yerleştir. Hattın sonunda son denetim kutusu vardır. Güvenilir kaynaktan gelen ok doğrudan yerleştirme adımına gider.</desc>
      <defs>
        <marker id="peb11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="peb11-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-tip" x="20" y="20" width="160" height="56" rx="6" />
      <text class="t-sm t-b t-on-tip" x="100" y="40">Kod ve ayarlar</text>
      <text class="t-xs t-on-tip" x="100" y="60">güvenilir</text>

      <rect class="n-warn" x="20" y="96" width="160" height="56" rx="6" />
      <text class="t-sm t-b t-on-warn" x="100" y="116">Veri tabanı</text>
      <text class="t-xs t-on-warn" x="100" y="136">yarı güvenilir</text>

      <rect class="n-danger" x="20" y="172" width="160" height="56" rx="6" />
      <text class="t-sm t-b t-on-danger" x="100" y="192">Kullanıcı, web, dosya</text>
      <text class="t-xs t-on-danger" x="100" y="212">güvenilmez</text>

      <path class="l" d="M180 124 H206" />
      <path class="l" d="M180 200 H206 V124" />
      <path class="l" d="M206 160 H216" marker-end="url(#peb11-ah)" />

      <rect class="n" x="220" y="130" width="100" height="60" rx="6" />
      <text class="t-sm t-b" x="270" y="150">Doğrula</text>
      <text class="t-xs t-muted" x="270" y="170">tür, uzunluk</text>

      <rect class="n" x="336" y="130" width="100" height="60" rx="6" />
      <text class="t-sm t-b" x="386" y="150">Temizle</text>
      <text class="t-xs t-muted" x="386" y="170">görünmez harf</text>

      <rect class="n" x="452" y="130" width="100" height="60" rx="6" />
      <text class="t-sm t-b" x="502" y="150">Etiketle</text>
      <text class="t-xs t-mono t-muted" x="502" y="170">&lt;yorum&gt;</text>

      <rect class="n-accent" x="568" y="130" width="132" height="60" rx="6" />
      <text class="t-sm t-b t-on-accent" x="634" y="150">Şablona</text>
      <text class="t-sm t-b t-on-accent" x="634" y="170">yerleştir</text>

      <path class="l" d="M320 160 H332" marker-end="url(#peb11-ah)" />
      <path class="l" d="M436 160 H448" marker-end="url(#peb11-ah)" />
      <path class="l" d="M552 160 H564" marker-end="url(#peb11-ah)" />

      <path class="l-tip" d="M180 48 H634 V126" marker-end="url(#peb11-ah-tip)" />
      <text class="t-xs t-tip" x="410" y="38">güvenilir değer doğrudan girer</text>

      <path class="l" d="M634 190 V230" marker-end="url(#peb11-ah)" />
      <rect class="n-info" x="460" y="234" width="240" height="52" rx="6" />
      <text class="t-sm t-b t-on-info" x="580" y="252">Son denetim</text>
      <text class="t-xs t-on-info" x="580" y="270">kalan yer tutucu yok, uzunluk sınırda</text>
    </svg>
  </DiagramFrame>
</template>
