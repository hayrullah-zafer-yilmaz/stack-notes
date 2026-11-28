<template>
  <DiagramFrame caption="Yavaş değişen ile hızlı değişen veriyi ayırmak. Getirici, anlamca aranması gereken ürün açıklamalarını indeksten bulur ve ürün kimliğini çıkarır. Fiyat ve stok gibi saniyeler içinde değişen alanlar ise o kimlikle, cevap üretilmeden hemen önce canlı servisten okunur. Bağlama her değer, ne zamana ait olduğunu söyleyen bir zaman damgasıyla girer. Canlı servis, kimliği modelden değil oturumdan aldığı yetkiyle kontrol eder.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r12f-title r12f-desc">
      <title id="r12f-title">İndeksten getirme ve canlı servisten okuma</title>
      <desc id="r12f-desc">Üst satırda soru, getirici, bağlam ve LLM kutuları soldan sağa oklarla bağlıdır. Getiriciden aşağı inen bir ok, ürün kimliğini alt satırdaki canlı servise taşır. Canlı servisten bağlama uzanan bir ok, zaman damgalı fiyat ve stoku taşır. Getiricinin altında tazeliği saatler, canlı servisin altında saniyeler yazar. Canlı servisin yanında, yetkinin oturumdan geldiğini söyleyen bir not vardır.</desc>
      <defs>
        <marker id="r12f-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="40" width="100" height="56" rx="8" />
      <text class="t-sm t-b" x="70" y="62">Soru</text>
      <text class="t-xs t-muted" x="70" y="80">fiyatı ne kadar?</text>
      <path class="l" d="M120 68 H156" marker-end="url(#r12f-ah)" />

      <rect class="n-info" x="160" y="40" width="170" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="245" y="60">Getirici + indeks</text>
      <text class="t-xs t-on-info" x="245" y="80">ürün açıklamaları</text>
      <text class="t-xs t-muted" x="245" y="110">tazelik: saatler</text>
      <path class="l" d="M330 68 H396" marker-end="url(#r12f-ah)" />
      <text class="t-xs t-muted" x="363" y="56">açıklama</text>

      <rect class="n-accent" x="400" y="40" width="160" height="56" rx="8" />
      <text class="t-sm t-b t-on-accent" x="480" y="60">Bağlam</text>
      <text class="t-xs t-on-accent" x="480" y="80">her değer zaman damgalı</text>
      <path class="l" d="M560 68 H596" marker-end="url(#r12f-ah)" />

      <rect class="n-tip" x="600" y="40" width="100" height="56" rx="8" />
      <text class="t-sm t-b t-on-tip" x="650" y="60">LLM</text>
      <text class="t-xs t-on-tip" x="650" y="80">cevap</text>

      <path class="l" d="M245 96 V164" marker-end="url(#r12f-ah)" />
      <text class="t-xs t-mono t-start" x="253" y="140">ürün = p-17</text>

      <rect class="n-warn" x="160" y="168" width="170" height="56" rx="8" />
      <text class="t-sm t-b t-on-warn" x="245" y="188">Canlı servis</text>
      <text class="t-xs t-on-warn" x="245" y="208">fiyat, stok</text>
      <text class="t-xs t-muted" x="245" y="238">tazelik: saniyeler</text>

      <path class="l" d="M330 196 H480 V100" marker-end="url(#r12f-ah)" />
      <text class="t-xs t-start" x="340" y="214">14:32:05 itibarıyla 1149 TL</text>

      <rect class="n-plain" x="20" y="168" width="120" height="56" rx="8" />
      <text class="t-xs t-b" x="80" y="188">yetki oturumdan,</text>
      <text class="t-xs t-b" x="80" y="204">modelden değil</text>
      <path class="l l-thin l-dash" d="M140 196 H160" />
    </svg>
  </DiagramFrame>
</template>
