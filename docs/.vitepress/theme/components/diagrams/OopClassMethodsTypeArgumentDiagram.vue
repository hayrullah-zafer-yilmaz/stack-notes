<template>
  <DiagramFrame caption="Statik soyut arayüz üyesiyle genel kodda tür argümanı, alıcı sınıfın yerini tutar. HepsiniOku metodunun kodu tektir. Metot Sicaklik tür argümanıyla çağrıldığında T.Olustur, Sicaklik.Olustur demektir; Urun tür argümanıyla çağrıldığında Urun.Olustur. Hangi sınıfın metodunun çalışacağını bir nesne değil, çağrıda yazılan tür argümanı belirler.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="c308c-title c308c-desc">
      <title id="c308c-title">T.Olustur çağrısının tür argümanına göre farklı sınıflara gitmesi</title>
      <desc id="c308c-desc">Solda iki çağrı kutusu: HepsiniOku&lt;Sicaklik&gt; ile T eşittir Sicaklik ve HepsiniOku&lt;Urun&gt; ile T eşittir Urun. Ortada tek bir kod kutusu: HepsiniOku&lt;T&gt; içinde T.Olustur(satir). Sağda iki statik metot kutusu: Sicaklik.Olustur ve Urun.Olustur. Birinci çağrı Sicaklik.Olustur'a, ikinci çağrı Urun.Olustur'a bağlanır.</desc>
      <defs>
        <marker id="c308c-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c308c-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="16" y="40" width="210" height="60" rx="6" />
      <text class="t-xs t-mono t-b t-on-accent" x="121" y="61">HepsiniOku&lt;Sicaklik&gt;(...)</text>
      <text class="t-xs t-mono t-on-accent" x="121" y="82">T = Sicaklik</text>

      <rect class="n-info" x="16" y="180" width="210" height="60" rx="6" />
      <text class="t-xs t-mono t-b t-on-info" x="121" y="201">HepsiniOku&lt;Urun&gt;(...)</text>
      <text class="t-xs t-mono t-on-info" x="121" y="222">T = Urun</text>

      <rect class="n-strong" x="262" y="96" width="196" height="88" rx="8" />
      <text class="t-sm t-mono t-b" x="360" y="118">HepsiniOku&lt;T&gt;</text>
      <text class="t-xs t-muted" x="360" y="138">tek kopya kod</text>
      <text class="t-sm t-mono" x="360" y="162">T.Olustur(satir)</text>

      <rect class="n" x="494" y="40" width="210" height="60" rx="8" />
      <text class="t-sm t-mono t-b" x="599" y="61">Sicaklik.Olustur</text>
      <text class="t-xs" x="599" y="82">metni int.Parse ile okur</text>

      <rect class="n" x="494" y="180" width="210" height="60" rx="8" />
      <text class="t-sm t-mono t-b" x="599" y="201">Urun.Olustur</text>
      <text class="t-xs" x="599" y="222">metni büyük harfe çevirir</text>

      <path class="l-accent" d="M226 70 H244 V124 H260" marker-end="url(#c308c-aha)" />
      <path class="l-info" d="M226 210 H244 V156 H260" marker-end="url(#c308c-ahi)" />
      <path class="l-accent" d="M458 124 H476 V70 H492" marker-end="url(#c308c-aha)" />
      <path class="l-info" d="M458 156 H476 V210 H492" marker-end="url(#c308c-ahi)" />

      <text class="t-xs t-muted" x="360" y="24">arayüz: static abstract T Olustur(string metin)</text>
      <text class="t-xs t-muted" x="360" y="264">her sınıf kendi statik Olustur metodunu yazmak zorundadır (CS0535)</text>
    </svg>
  </DiagramFrame>
</template>
