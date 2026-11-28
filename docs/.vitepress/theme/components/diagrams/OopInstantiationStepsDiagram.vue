<template>
  <DiagramFrame caption="new Kitap(…) ifadesinin dört adımı. Çalışma zamanı önce heap'te yer ayırır ve belleği temizler; bu yüzden yapıcı başladığında alanlar null, 0 ve false değerindedir. Sonra sizin yazdığınız yapıcı alanlara değer verir. En son new, yeni nesnenin referansını döndürür ve bu referans kitap değişkenine atanır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="opf3-title opf3-desc">
      <title id="opf3-title">new ifadesinin dört adımı</title>
      <desc id="opf3-desc">Üstte new Kitap("Sefiller", 560) ifadesi. Altında soldan sağa dört adım kutusu: 1. Yer ayırma, 2. Sıfırlama, 3. Yapıcı, 4. Referans. Her adımın altında nesnenin o anki hali çizilir: önce boş bir bellek alanı, sonra ad null, sayfa 0, ödünçte false, sonra ad Sefiller, sayfa 560, ödünçte false, en son kitap değişkeninden nesneye giden bir ok. İlk iki adımı çalışma zamanı, üçüncüyü sizin kodunuz yapar.</desc>
      <defs>
        <marker id="opf3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="220" y="10" width="280" height="32" rx="6" />
      <text class="t-sm t-mono" x="360" y="26">new Kitap("Sefiller", 560)</text>
      <path class="l" d="M360 42 V52 H97 V60" marker-end="url(#opf3-ah)" />

      <rect class="n-info" x="20" y="64" width="154" height="62" rx="6" />
      <text class="t-sm t-b t-on-info" x="97" y="82">1. Yer ayırma</text>
      <text class="t-xs t-on-info" x="97" y="100">heap'te nesne kadar yer,</text>
      <text class="t-xs t-on-info" x="97" y="114">işaretçi ilerler</text>

      <path class="l" d="M174 95 H189" marker-end="url(#opf3-ah)" />
      <rect class="n-info" x="193" y="64" width="154" height="62" rx="6" />
      <text class="t-sm t-b t-on-info" x="270" y="82">2. Sıfırlama</text>
      <text class="t-xs t-on-info" x="270" y="100">bütün alanlar</text>
      <text class="t-xs t-on-info" x="270" y="114">varsayılan değerde</text>

      <path class="l" d="M347 95 H362" marker-end="url(#opf3-ah)" />
      <rect class="n-accent" x="366" y="64" width="154" height="62" rx="6" />
      <text class="t-sm t-b t-on-accent" x="443" y="82">3. Yapıcı</text>
      <text class="t-xs t-on-accent" x="443" y="100">sizin kodunuz alanlara</text>
      <text class="t-xs t-on-accent" x="443" y="114">ilk değerlerini verir</text>

      <path class="l" d="M520 95 H535" marker-end="url(#opf3-ah)" />
      <rect class="n-tip" x="539" y="64" width="154" height="62" rx="6" />
      <text class="t-sm t-b t-on-tip" x="616" y="82">4. Referans</text>
      <text class="t-xs t-on-tip" x="616" y="100">new'un değeri: yeni</text>
      <text class="t-xs t-on-tip" x="616" y="114">nesneye giden yol</text>

      <path class="l l-thin l-dash" d="M97 126 V146" />
      <path class="l l-thin l-dash" d="M270 126 V146" />
      <path class="l l-thin l-dash" d="M443 126 V146" />
      <path class="l l-thin l-dash" d="M616 126 V146" />

      <rect class="n-ghost" x="30" y="150" width="134" height="84" rx="6" />
      <text class="t-xs t-muted" x="97" y="184">temizlenmiş</text>
      <text class="t-xs t-muted" x="97" y="200">boş bellek</text>

      <rect class="n-plain" x="203" y="150" width="134" height="84" rx="6" />
      <text class="t-xs t-mono t-muted" x="270" y="166">Kitap</text>
      <text class="t-xs t-mono" x="270" y="186">_ad = null</text>
      <text class="t-xs t-mono" x="270" y="204">_sayfaSayisi = 0</text>
      <text class="t-xs t-mono" x="270" y="222">_oduncte = false</text>

      <rect class="n-accent" x="376" y="150" width="134" height="84" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="443" y="166">Kitap</text>
      <text class="t-xs t-mono t-on-accent" x="443" y="186">_ad = "Sefiller"</text>
      <text class="t-xs t-mono t-on-accent" x="443" y="204">_sayfaSayisi = 560</text>
      <text class="t-xs t-mono t-on-accent" x="443" y="222">_oduncte = false</text>

      <rect class="n" x="549" y="150" width="56" height="30" rx="6" />
      <text class="t-xs t-mono" x="577" y="165">kitap</text>
      <path class="l-accent" d="M577 180 V196 H640 V206" marker-end="url(#opf3-ah)" />
      <rect class="n-accent" x="604" y="210" width="80" height="26" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="644" y="223">Kitap</text>

      <path class="l l-thin" d="M30 262 H337" />
      <text class="t-xs t-muted" x="183" y="276">çalışma zamanı yapar</text>
      <path class="l l-thin" d="M376 262 H510" />
      <text class="t-xs t-muted" x="443" y="276">sizin kodunuz</text>
      <path class="l l-thin" d="M549 262 H693" />
      <text class="t-xs t-muted" x="621" y="276">atama: var kitap = …</text>
    </svg>
  </DiagramFrame>
</template>
