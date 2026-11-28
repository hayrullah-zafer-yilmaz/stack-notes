<template>
  <DiagramFrame caption="Parça üst verisinin alan grupları (satırlar) ve RAG hattında kullanıldıkları yerler (sütunlar). Dolu nokta, o alanın o işte kullanıldığını gösterir. Yetki alanları yalnızca filtrede kullanılır ama orada zorunludur. Sütunların altındaki sayılar ilgili konuların numaralarıdır.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="r04e-title r04e-desc">
      <title id="r04e-title">Üst veri alanları ve kullanıldıkları yerler</title>
      <desc id="r04e-desc">Yedi satır ve beş sütunlu bir tablo. Satırlar: kimlik ve sıra, kaynak ve başlık, bölüm yolu ve sayfa, zaman, dil ve tür, yetki, sürüm ve hat. Sütunlar: atıf, filtre, bağlam, güncelleme ve silme, hata ayıklama. Kimlik atıf, bağlam, güncelleme ve hata ayıklamada; kaynak ve başlık atıf, filtre, bağlam ve hata ayıklamada; bölüm yolu atıf, bağlam ve hata ayıklamada; zaman atıf, filtre, bağlam ve güncellemede; dil ve tür filtre ve hata ayıklamada; yetki filtrede zorunlu ve güncellemede; sürüm ve hat atıf, filtre, güncelleme ve hata ayıklamada kullanılıyor.</desc>

      <text class="t-xs t-b" x="290" y="26">Atıf</text>
      <text class="t-xs t-muted" x="290" y="42">17.19</text>
      <text class="t-xs t-b" x="380" y="26">Filtre</text>
      <text class="t-xs t-muted" x="380" y="42">17.61</text>
      <text class="t-xs t-b" x="470" y="26">Bağlam</text>
      <text class="t-xs t-muted" x="470" y="42">17.16</text>
      <text class="t-xs t-b" x="560" y="26">Güncelleme</text>
      <text class="t-xs t-muted" x="560" y="42">17.47 – 17.48</text>
      <text class="t-xs t-b" x="650" y="26">Hata ayıklama</text>
      <text class="t-xs t-muted" x="650" y="42">ölçüm, kayıt</text>

      <path class="l l-thin l-dash" d="M20 56 H700 M20 92 H700 M20 128 H700 M20 164 H700 M20 200 H700 M20 236 H700 M20 272 H700 M20 308 H700" />

      <text class="t-sm t-b t-start" x="20" y="68">Kimlik ve sıra</text>
      <text class="t-xs t-mono t-muted t-start" x="20" y="83">parca_kimligi, sira</text>
      <circle class="dot-accent" cx="290" cy="74" r="6" />
      <circle class="dot-accent" cx="470" cy="74" r="6" />
      <circle class="dot-accent" cx="560" cy="74" r="6" />
      <circle class="dot-accent" cx="650" cy="74" r="6" />

      <text class="t-sm t-b t-start" x="20" y="104">Kaynak ve başlık</text>
      <text class="t-xs t-mono t-muted t-start" x="20" y="119">baslik, kaynak</text>
      <circle class="dot-accent" cx="290" cy="110" r="6" />
      <circle class="dot-accent" cx="380" cy="110" r="6" />
      <circle class="dot-accent" cx="470" cy="110" r="6" />
      <circle class="dot-accent" cx="650" cy="110" r="6" />

      <text class="t-sm t-b t-start" x="20" y="140">Bölüm yolu ve sayfa</text>
      <text class="t-xs t-mono t-muted t-start" x="20" y="155">bolum_yolu, sayfa</text>
      <circle class="dot-accent" cx="290" cy="146" r="6" />
      <circle class="dot-accent" cx="470" cy="146" r="6" />
      <circle class="dot-accent" cx="650" cy="146" r="6" />

      <text class="t-sm t-b t-start" x="20" y="176">Zaman</text>
      <text class="t-xs t-mono t-muted t-start" x="20" y="191">guncellenme, yururluk_*</text>
      <circle class="dot-accent" cx="290" cy="182" r="6" />
      <circle class="dot-accent" cx="380" cy="182" r="6" />
      <circle class="dot-accent" cx="470" cy="182" r="6" />
      <circle class="dot-accent" cx="560" cy="182" r="6" />

      <text class="t-sm t-b t-start" x="20" y="212">Dil ve tür</text>
      <text class="t-xs t-mono t-muted t-start" x="20" y="227">dil, tur</text>
      <circle class="dot-accent" cx="380" cy="218" r="6" />
      <circle class="dot-accent" cx="650" cy="218" r="6" />

      <text class="t-sm t-b t-start" x="20" y="248">Yetki</text>
      <text class="t-xs t-mono t-muted t-start" x="20" y="263">izinli_gruplar, kiraci</text>
      <rect class="n-danger" x="346" y="243" width="68" height="22" rx="11" />
      <text class="t-xs t-b t-on-danger" x="380" y="254">zorunlu</text>
      <circle class="dot-accent" cx="560" cy="254" r="6" />

      <text class="t-sm t-b t-start" x="20" y="284">Sürüm ve hat</text>
      <text class="t-xs t-mono t-muted t-start" x="20" y="299">surum, icerik_ozeti</text>
      <circle class="dot-accent" cx="290" cy="290" r="6" />
      <circle class="dot-accent" cx="380" cy="290" r="6" />
      <circle class="dot-accent" cx="560" cy="290" r="6" />
      <circle class="dot-accent" cx="650" cy="290" r="6" />
    </svg>
  </DiagramFrame>
</template>
