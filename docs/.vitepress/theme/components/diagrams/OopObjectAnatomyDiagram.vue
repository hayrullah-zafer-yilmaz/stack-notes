<template>
  <DiagramFrame caption="Bir nesnenin iki katmanı. İçeride gizli durum (alanlar), dışta herkesin görebildiği metotlar ve özellikler durur. Çağıran kod nesneye bir mesaj gönderir, yani bir metodunu çağırır; gizli alana doğrudan uzanma girişimi ise derleyici tarafından reddedilir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="opb1-title opb1-desc">
      <title id="opb1-title">Nesnenin yapısı: gizli durum ve dışa açık davranış</title>
      <desc id="opb1-desc">Solda çağıran kod kutusu var ve hesap.ParaCek(30m) satırını içeriyor. Sağda hesap nesnesi var. Nesnenin içinde ParaYatir, ParaCek ve Bakiye adlı üç dışa açık üye ile bunların arkasında _bakiye ve Sahip değerlerini tutan gizli durum kutusu bulunuyor. Çağıran koddan ParaCek üyesine giden ok kabul ediliyor; _bakiye alanına giden kesikli ok erişilemez diye reddediliyor.</desc>
      <defs>
        <marker id="opb1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opb1-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="104" width="190" height="72" rx="6" />
      <text class="t-sm t-b" x="115" y="126">Çağıran kod</text>
      <text class="t-xs t-mono" x="115" y="152">hesap.ParaCek(30m)</text>

      <rect class="n" x="262" y="20" width="438" height="262" rx="10" />
      <text class="t-sm t-b" x="481" y="42">hesap nesnesi (BankaHesabi örneği)</text>

      <text class="t-xs t-muted" x="360" y="66">dışa açık: davranış</text>
      <rect class="n-info" x="284" y="78" width="152" height="40" rx="6" />
      <text class="t-xs t-mono t-on-info" x="360" y="98">ParaYatir(tutar)</text>
      <rect class="n-info" x="284" y="130" width="152" height="40" rx="6" />
      <text class="t-xs t-mono t-on-info" x="360" y="150">ParaCek(tutar)</text>
      <rect class="n-info" x="284" y="182" width="152" height="40" rx="6" />
      <text class="t-xs t-mono t-on-info" x="360" y="202">Bakiye (özellik)</text>

      <text class="t-xs t-muted" x="584" y="66">gizli: durum</text>
      <rect class="n-accent" x="484" y="78" width="200" height="144" rx="6" />
      <text class="t-sm t-b t-on-accent" x="584" y="104">private alanlar</text>
      <text class="t-sm t-mono t-on-accent" x="584" y="140">_bakiye = 120</text>
      <text class="t-sm t-mono t-on-accent" x="584" y="170">Sahip = Ayşe</text>
      <text class="t-xs t-on-accent" x="584" y="200">yalnızca metotlar değiştirir</text>

      <path class="l l-thin" d="M436 98 H484" />
      <path class="l l-thin" d="M436 150 H484" />
      <path class="l l-thin" d="M436 202 H484" />

      <path class="l-accent" d="M210 140 H246 V150 H282" marker-end="url(#opb1-ah)" />
      <text class="t-xs t-accent" x="236" y="124">mesaj</text>

      <path class="l-danger l-dash" d="M115 176 V256 H584 V224" marker-end="url(#opb1-ahd)" />
      <text class="t-xs t-start t-danger" x="128" y="236">✗ hesap._bakiye</text>
      <text class="t-xs t-start t-danger" x="128" y="272">erişilemez (CS0122)</text>
    </svg>
  </DiagramFrame>
</template>
