<template>
  <DiagramFrame caption="Aynı sepetin üç biçimi. Prosedürel çözümde veri herkese açık bir dizidir; fonksiyonlar onu dışarıdan işler ve herhangi bir satır onu bozabilir. Fonksiyonel çözümde sepet değişmezdir; Ekle yeni bir sepet üretir, hesaplar saf fonksiyonlardır. Nesne yönelimli çözümde veri nesnenin içinde gizlidir; dışarıdan yalnızca metotlar çağrılabilir ve Ekle geçersiz adedi kapıda reddeder.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="opc5-title opc5-desc">
      <title id="opc5-title">Sepet problemi: prosedürel, fonksiyonel ve nesne yönelimli çözümde veri ve davranış</title>
      <desc id="opc5-desc">Üç sütun. Prosedürel sütunda public alanlı Kalem dizisi, onu okuyan AraToplam ve IndirimHesapla fonksiyonları ve diziyi doğrudan bozan sepet[1].Adet = -3 satırı var. Fonksiyonel sütunda boş sepetten Ekle ile yeni bir sepet üretiliyor, AraToplam ve Toplam saf fonksiyonları sepeti alıp sayı döndürüyor. Nesne yönelimli sütunda Sepet nesnesinin içinde private kalemler ve indirimler, kenarında Ekle ve Toplam metotları var; dışarıdan gelen -3 adetli Ekle çağrısı reddediliyor.</desc>
      <defs>
        <marker id="opc5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opc5-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="130" y="22">Prosedürel</text>
      <text class="t-b" x="360" y="22">Fonksiyonel</text>
      <text class="t-b" x="590" y="22">Nesne yönelimli</text>

      <rect class="n" x="30" y="44" width="200" height="56" rx="6" />
      <text class="t-sm t-mono t-b" x="130" y="62">Kalem[] sepet</text>
      <text class="t-xs t-muted" x="130" y="82">public: Ad, Fiyat, Adet</text>

      <path class="l" d="M130 136 V104" marker-end="url(#opc5-ah)" />
      <text class="t-xs t-muted t-start" x="136" y="120">okur</text>

      <rect class="n-info" x="30" y="140" width="200" height="36" rx="6" />
      <text class="t-xs t-mono t-on-info" x="130" y="158">AraToplam(sepet)</text>
      <rect class="n-info" x="30" y="186" width="200" height="36" rx="6" />
      <text class="t-xs t-mono t-on-info" x="130" y="204">IndirimHesapla(tutar)</text>

      <rect class="n-danger" x="30" y="244" width="200" height="36" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="130" y="262">sepet[1].Adet = -3;</text>
      <path class="l-danger l-dash" d="M230 262 H242 V72 H234" marker-end="url(#opc5-ahd)" />

      <text class="t-xs t-danger" x="130" y="312">veri herkese açık</text>

      <path class="l-thin l-dash" d="M248 34 V326" />

      <rect class="n-tip" x="270" y="44" width="180" height="40" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="360" y="64">bos: Sepet []</text>

      <path class="l" d="M360 84 V112" marker-end="url(#opc5-ah)" />
      <text class="t-xs t-muted t-start" x="366" y="98">Ekle: yeni sepet</text>

      <rect class="n-tip" x="270" y="116" width="180" height="40" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="360" y="136">sepet: Sepet [3 kalem]</text>

      <rect class="n-info" x="270" y="180" width="180" height="44" rx="6" />
      <text class="t-xs t-mono t-on-info" x="360" y="194">AraToplam(sepet)</text>
      <text class="t-xs t-on-info" x="360" y="212">→ 730</text>

      <rect class="n-info" x="270" y="234" width="180" height="44" rx="6" />
      <text class="t-xs t-mono t-on-info" x="360" y="248">Toplam(sepet, kurallar)</text>
      <text class="t-xs t-on-info" x="360" y="266">→ 657</text>

      <text class="t-xs t-tip" x="360" y="312">veri değişmez, hesap saf</text>

      <path class="l-thin l-dash" d="M470 34 V326" />

      <rect class="n-accent" x="486" y="44" width="200" height="190" rx="8" />
      <text class="t-sm t-mono t-b t-on-accent" x="586" y="62">sepet: Sepet</text>

      <rect class="n-strong" x="506" y="78" width="160" height="48" rx="6" />
      <text class="t-xs t-muted" x="586" y="92">private</text>
      <text class="t-xs t-mono" x="586" y="110">kalemler, indirimler</text>

      <rect class="n" x="506" y="136" width="160" height="36" rx="6" />
      <text class="t-xs t-mono" x="586" y="154">Ekle(ad, fiyat, adet)</text>
      <rect class="n" x="506" y="182" width="160" height="36" rx="6" />
      <text class="t-xs t-mono" x="586" y="200">AraToplam, Toplam</text>

      <rect class="n-danger" x="486" y="250" width="200" height="36" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="586" y="268">Ekle(..., -3) reddedilir</text>
      <path class="l-danger" d="M686 268 H700 V154 H670" marker-end="url(#opc5-ahd)" />

      <text class="t-xs t-accent" x="586" y="312">kurallar tek kapıda</text>
    </svg>
  </DiagramFrame>
</template>
