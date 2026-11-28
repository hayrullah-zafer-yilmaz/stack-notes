<template>
  <DiagramFrame caption="Komut ve sorgu. Sorgular nesnenin durumundan bir bilgi okur ve hiçbir şeyi değiştirmez; kaç kez çağrılırsa çağrılsın sonuç aynıdır. Komutlar durumu değiştirir ve bunu bir fiille adlandırılarak belli eder. En tehlikelisi, sorgu gibi adlandırılmış ama durumu değiştiren metottur.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="ope10-title ope10-desc">
      <title id="ope10-title">Sorgu ve komut metotlarının nesnenin durumuyla ilişkisi</title>
      <desc id="ope10-desc">Ortada SiraMakinesi nesnesi ve SonVerilen eşittir 1 durumu. Solda sorgu kutusu: sonuç döndürür, durumu değiştirmez; örnekler SonVerilen, KdvliFiyat(), ToString(). Nesneden sorguya okur oku. Sağda komut kutusu: durumu değiştirir, adı bir fiildir; örnekler NumaraVer(), KargoyaVer(), Kilitle(sifre). Komuttan nesneye değiştirir oku. Altta kırmızı kutu: Siradaki() sorgu gibi görünür ama durumu değiştirir; okumak için yapılan her çağrı bir numara tüketir.</desc>
      <defs>
        <marker id="ope10-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="ope10-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="30" width="190" height="170" rx="8" />
      <text class="t-b t-on-info" x="115" y="52">sorgu</text>
      <text class="t-xs t-on-info" x="115" y="74">sonuç döndürür</text>
      <text class="t-xs t-on-info" x="115" y="92">durumu değiştirmez</text>
      <text class="t-sm t-mono t-on-info" x="115" y="126">SonVerilen</text>
      <text class="t-sm t-mono t-on-info" x="115" y="150">KdvliFiyat()</text>
      <text class="t-sm t-mono t-on-info" x="115" y="174">ToString()</text>

      <rect class="n-strong" x="270" y="70" width="180" height="90" rx="8" />
      <text class="t-sm t-b" x="360" y="92">SiraMakinesi</text>
      <text class="t-xs t-muted" x="360" y="114">durum</text>
      <text class="t-sm t-mono" x="360" y="136">SonVerilen = 1</text>

      <path class="l-info" d="M270 115 H214" marker-end="url(#ope10-ahi)" />
      <text class="t-xs t-info" x="240" y="100">okur</text>
      <path class="l-accent" d="M510 115 H454" marker-end="url(#ope10-aha)" />
      <text class="t-xs t-accent" x="482" y="100">değiştirir</text>

      <rect class="n-accent" x="510" y="30" width="190" height="170" rx="8" />
      <text class="t-b t-on-accent" x="605" y="52">komut</text>
      <text class="t-xs t-on-accent" x="605" y="74">durumu değiştirir</text>
      <text class="t-xs t-on-accent" x="605" y="92">adı bir fiildir</text>
      <text class="t-sm t-mono t-on-accent" x="605" y="126">NumaraVer()</text>
      <text class="t-sm t-mono t-on-accent" x="605" y="150">KargoyaVer()</text>
      <text class="t-sm t-mono t-on-accent" x="605" y="174">Kilitle(sifre)</text>

      <rect class="n-danger" x="150" y="224" width="420" height="58" rx="8" />
      <text class="t-sm t-on-danger" x="360" y="243"><tspan class="t-mono t-b">Siradaki()</tspan> sorgu gibi görünür, durumu değiştirir</text>
      <text class="t-xs t-on-danger" x="360" y="265">okumak için yapılan her çağrı bir numara tüketir</text>
    </svg>
  </DiagramFrame>
</template>
