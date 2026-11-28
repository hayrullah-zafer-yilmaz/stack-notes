<template>
  <DiagramFrame caption="Şablon metot. Icecek.Hazirla() dört adımın sırasını sabitler ve sanal olmadığı için alt sınıflar bu sırayı değiştiremez. Birinci ve üçüncü adım taban sınıfta yazılıdır. İkinci adım soyuttur; Cay ve Kahve onu kendi yöntemleriyle yazmak zorundadır. Dördüncü adım varsayılanı boş olan bir kancadır: Kahve onu ezip süt ekler, Cay ezmez.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c311b-title c311b-desc">
      <title id="c311b-title">Şablon metotta sabit, soyut ve kanca adımlar</title>
      <desc id="c311b-desc">Üstte Hazirla() metodunun dört adımı soldan sağa: 1. su kaynat (taban sınıf), 2. Demle() (soyut), 3. bardağa dök (taban sınıf), 4. EkMalzeme() (sanal kanca). Altında iki satırlık bir tablo: Cay satırında ikinci adım 15 dakika demle, dördüncü adım ezilmedi; Kahve satırında ikinci adım süzgeçten geçir, dördüncü adım süt. Birinci ve üçüncü adım iki satırda da taban sürümdür.</desc>
      <defs>
        <marker id="c311b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm" x="395" y="22">Hazirla(): sırayı taban sınıf belirler, alt sınıf yalnızca boşlukları doldurur</text>
      <path class="l l-thin" d="M96 42 V34 H694 V42" />

      <rect class="n-info" x="96" y="50" width="136" height="54" rx="6" />
      <text class="t-xs t-b t-on-info" x="164" y="72">1. Su kaynat</text>
      <text class="t-xs t-on-info" x="164" y="90">taban sınıf</text>

      <path class="l" d="M232 77 H246" marker-end="url(#c311b-ah)" />
      <rect class="n-ghost" x="250" y="50" width="136" height="54" rx="6" />
      <text class="t-xs t-b t-mono" x="318" y="72">2. Demle()</text>
      <text class="t-xs t-muted" x="318" y="90">abstract</text>

      <path class="l" d="M386 77 H400" marker-end="url(#c311b-ah)" />
      <rect class="n-info" x="404" y="50" width="136" height="54" rx="6" />
      <text class="t-xs t-b t-on-info" x="472" y="72">3. Bardağa dök</text>
      <text class="t-xs t-on-info" x="472" y="90">taban sınıf</text>

      <path class="l" d="M540 77 H554" marker-end="url(#c311b-ah)" />
      <rect class="n-warn" x="558" y="50" width="136" height="54" rx="6" />
      <text class="t-xs t-b t-mono t-on-warn" x="626" y="72">4. EkMalzeme()</text>
      <text class="t-xs t-on-warn" x="626" y="90">virtual: kanca</text>

      <path class="l l-thin l-dash" d="M20 124 H700" />

      <text class="t-sm t-b t-mono t-start" x="20" y="157">Cay</text>
      <rect class="n-plain" x="96" y="138" width="136" height="34" rx="6" />
      <text class="t-xs t-muted" x="164" y="155">taban sürüm</text>
      <rect class="n-accent" x="250" y="138" width="136" height="34" rx="6" />
      <text class="t-xs t-on-accent" x="318" y="155">15 dakika demle</text>
      <rect class="n-plain" x="404" y="138" width="136" height="34" rx="6" />
      <text class="t-xs t-muted" x="472" y="155">taban sürüm</text>
      <rect class="n-plain" x="558" y="138" width="136" height="34" rx="6" />
      <text class="t-xs t-muted" x="626" y="155">ezmedi: ek yok</text>

      <text class="t-sm t-b t-mono t-start" x="20" y="203">Kahve</text>
      <rect class="n-plain" x="96" y="184" width="136" height="34" rx="6" />
      <text class="t-xs t-muted" x="164" y="201">taban sürüm</text>
      <rect class="n-accent" x="250" y="184" width="136" height="34" rx="6" />
      <text class="t-xs t-on-accent" x="318" y="201">süzgeçten geçir</text>
      <rect class="n-plain" x="404" y="184" width="136" height="34" rx="6" />
      <text class="t-xs t-muted" x="472" y="201">taban sürüm</text>
      <rect class="n-accent" x="558" y="184" width="136" height="34" rx="6" />
      <text class="t-xs t-on-accent" x="626" y="201">ezdi: süt ekle</text>

      <rect class="n-info" x="96" y="250" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="116" y="257">sabit adım</text>
      <rect class="n-ghost" x="230" y="250" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="250" y="257">soyut: yazmak zorunlu</text>
      <rect class="n-warn" x="410" y="250" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="430" y="257">sanal: ezmek isteğe bağlı</text>
      <rect class="n-accent" x="590" y="250" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="610" y="257">alt sınıfın kodu</text>
    </svg>
  </DiagramFrame>
</template>
