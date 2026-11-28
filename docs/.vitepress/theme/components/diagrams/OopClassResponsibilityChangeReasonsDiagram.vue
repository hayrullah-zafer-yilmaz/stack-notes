<template>
  <DiagramFrame caption="Aynı üç değişiklik isteği, iki farklı tasarımda. Solda üç istek de tek bir sınıfa, KutuphaneIslemleri'ne gelir; bu sınıfın değişmek için üç ayrı nedeni vardır. Sağda her istek yalnızca kendi sınıfına dokunur: ödünç kuralları Uye ve Odunc'a, fiş biçimi FisYazici'ya, bildirim kanalı IBildirimKanali'nin bir uygulamasına.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="c322c-title c322c-desc">
      <title id="c322c-title">Bir sınıfın değişmek için kaç nedeni var?</title>
      <desc id="c322c-desc">Ortada alt alta üç değişiklik kaynağı var: kütüphane yönetimi ödünç kurallarını, ön masa fiş biçimini, bilgi işlem bildirim kanalını değiştirmek istiyor. Soldaki önce tasarımında üç kaynaktan çıkan oklar aynı büyük KutuphaneIslemleri kutusuna gider. Sağdaki sonra tasarımında her kaynaktan çıkan ok ayrı bir sınıfa gider: Uye ve Odunc, FisYazici ve IBildirimKanali.</desc>
      <defs>
        <marker id="c322c-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c322c-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="110" y="34">önce: tek sınıf</text>
      <text class="t-sm t-b" x="360" y="34">değişikliği isteyen</text>
      <text class="t-sm t-b" x="610" y="34">sonra: ayrı sınıflar</text>

      <rect class="n-warn" x="20" y="60" width="180" height="210" rx="6" />
      <text class="t-sm t-b t-mono t-on-warn" x="110" y="140">KutuphaneIslemleri</text>
      <text class="t-xs t-mono t-on-warn" x="110" y="166">OduncVer, IadeAl</text>
      <text class="t-xs t-on-warn" x="110" y="192">3 değişim nedeni</text>

      <rect class="n-info" x="285" y="60" width="150" height="56" rx="6" />
      <text class="t-xs t-b t-on-info" x="360" y="80">Kütüphane yönetimi</text>
      <text class="t-xs t-on-info" x="360" y="98">ödünç kuralları</text>

      <rect class="n-info" x="285" y="137" width="150" height="56" rx="6" />
      <text class="t-xs t-b t-on-info" x="360" y="157">Ön masa</text>
      <text class="t-xs t-on-info" x="360" y="175">fiş biçimi</text>

      <rect class="n-info" x="285" y="214" width="150" height="56" rx="6" />
      <text class="t-xs t-b t-on-info" x="360" y="234">Bilgi işlem</text>
      <text class="t-xs t-on-info" x="360" y="252">bildirim kanalı</text>

      <path class="l-warn" d="M285 88 H204" marker-end="url(#c322c-ahw)" />
      <path class="l-warn" d="M285 165 H204" marker-end="url(#c322c-ahw)" />
      <path class="l-warn" d="M285 242 H204" marker-end="url(#c322c-ahw)" />

      <path class="l-tip" d="M435 88 H516" marker-end="url(#c322c-aht)" />
      <path class="l-tip" d="M435 165 H516" marker-end="url(#c322c-aht)" />
      <path class="l-tip" d="M435 242 H516" marker-end="url(#c322c-aht)" />

      <rect class="n-tip" x="520" y="60" width="180" height="56" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="610" y="88">Uye, Odunc</text>

      <rect class="n-tip" x="520" y="137" width="180" height="56" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="610" y="165">FisYazici</text>

      <rect class="n-tip" x="520" y="214" width="180" height="56" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="610" y="242">IBildirimKanali</text>
    </svg>
  </DiagramFrame>
</template>
