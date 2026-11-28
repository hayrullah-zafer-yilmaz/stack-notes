<template>
  <DiagramFrame caption="Solda üçüncü satırdaki sözdizimi hatası, dosya ayrıştırılırken bulunur; yürütme hiç başlamadığı için ilk iki satır da çalışmaz. Sağda dosya sorunsuz ayrıştırılır ve çalışmaya başlar; ilk satır çalışır, ikinci satırda ReferenceError fırlatılır ve betik durur, üçüncü satıra sıra gelmez.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="a4-title a4-desc">
      <title id="a4-title">Sözdizimi hatası ile çalışma zamanı hatasının karşılaştırması</title>
      <desc id="a4-desc">İki panel yan yanadır. Sol panelde sozdizimi.js dosyasının üç satırı vardır; üçüncü satır "let x = ;" kırmızıyla işaretlidir ve üç satırın hiçbiri çalışmamıştır. Konsol çıktısında yalnızca SyntaxError görünür. Sağ panelde calisma.js dosyasının ikinci satırı "bilinmeyen()" turuncuyla işaretlidir; birinci satır çalışmış, üçüncü satıra sıra gelmemiştir. Konsol çıktısında önce "bir", sonra ReferenceError görünür.</desc>
      <defs>
        <marker id="a4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b t-danger" x="185" y="18">Sözdizimi hatası</text>
      <text class="t-sm t-mono t-muted" x="185" y="38">sozdizimi.js</text>
      <rect class="n-plain" x="20" y="52" width="330" height="106" rx="6" />
      <rect class="n-danger" x="28" y="122" width="314" height="24" rx="4" />
      <text class="t-xs t-muted t-start" x="36" y="74">1</text>
      <text class="t-sm t-mono t-start" x="56" y="74">console.log('bir')</text>
      <text class="t-xs t-danger t-end" x="338" y="74">✗ çalışmadı</text>
      <text class="t-xs t-muted t-start" x="36" y="104">2</text>
      <text class="t-sm t-mono t-start" x="56" y="104">console.log('iki')</text>
      <text class="t-xs t-danger t-end" x="338" y="104">✗ çalışmadı</text>
      <text class="t-xs t-on-danger t-start" x="36" y="134">3</text>
      <text class="t-sm t-mono t-on-danger t-start" x="56" y="134">let x = ;</text>
      <text class="t-xs t-on-danger t-end" x="334" y="134">ayrıştırılamadı</text>

      <path class="l" d="M60 158 V192" marker-end="url(#a4-ah)" />
      <text class="t-xs t-muted t-start" x="72" y="175">ayrıştırma başarısız: yürütme başlamaz</text>

      <rect class="n" x="20" y="196" width="330" height="76" rx="6" />
      <text class="t-xs t-muted t-start" x="36" y="212">Konsol çıktısı</text>
      <text class="t-sm t-muted t-start" x="36" y="234">(hiçbir satır yazılmadı)</text>
      <text class="t-xs t-mono t-danger t-start" x="36" y="256">SyntaxError: Unexpected token ';'</text>

      <text class="t-b t-warn" x="535" y="18">Çalışma zamanı hatası</text>
      <text class="t-sm t-mono t-muted" x="535" y="38">calisma.js</text>
      <rect class="n-plain" x="370" y="52" width="330" height="106" rx="6" />
      <rect class="n-warn" x="378" y="92" width="314" height="24" rx="4" />
      <text class="t-xs t-muted t-start" x="386" y="74">1</text>
      <text class="t-sm t-mono t-start" x="406" y="74">console.log('bir')</text>
      <text class="t-xs t-tip t-end" x="688" y="74">✓ çalıştı</text>
      <text class="t-xs t-on-warn t-start" x="386" y="104">2</text>
      <text class="t-sm t-mono t-on-warn t-start" x="406" y="104">bilinmeyen()</text>
      <text class="t-xs t-on-warn t-end" x="684" y="104">hata fırlatıldı</text>
      <text class="t-xs t-muted t-start" x="386" y="134">3</text>
      <text class="t-sm t-mono t-start" x="406" y="134">console.log('uc')</text>
      <text class="t-xs t-muted t-end" x="688" y="134">sıra gelmedi</text>

      <path class="l" d="M410 158 V192" marker-end="url(#a4-ah)" />
      <text class="t-xs t-muted t-start" x="422" y="175">ayrıştırma başarılı: satır satır yürütme</text>

      <rect class="n" x="370" y="196" width="330" height="76" rx="6" />
      <text class="t-xs t-muted t-start" x="386" y="212">Konsol çıktısı</text>
      <text class="t-sm t-mono t-start" x="386" y="234">bir</text>
      <text class="t-xs t-mono t-danger t-start" x="386" y="256">ReferenceError: bilinmeyen is not defined</text>
    </svg>
  </DiagramFrame>
</template>
