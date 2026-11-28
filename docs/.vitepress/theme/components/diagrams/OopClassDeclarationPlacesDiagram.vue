<template>
  <DiagramFrame caption="Üst düzey deyimler kullanan tek bir dosyada sınıfın bildirilebileceği yerler. Deyimler her zaman en başta durur. Sınıf genel ad alanında, adlı bir ad alanının içinde ya da başka bir sınıfın içinde bildirilebilir. Deyimlerden önce ya da bir metodun gövdesinde bildirilemez.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="c301b-title c301b-desc">
      <title id="c301b-title">Bir C# dosyasında sınıfın bildirilebileceği ve bildirilemeyeceği yerler</title>
      <desc id="c301b-desc">Program.cs dosyasını temsil eden büyük bir çerçeve. En üstte üst düzey deyimler şeridi. Altında solda genel ad alanındaki Kitap sınıfı ve deyimlerden önce bildirilen sınıf için CS8803 hatası. Sağda Okul ad alanı, onun içinde Ders sınıfı, Ders'in içinde iç içe Sinav sınıfı ve bir metodun içinde bildirilmeye çalışılan, izin verilmeyen Yerel sınıfı.</desc>

      <rect class="n-plain" x="20" y="20" width="680" height="296" rx="10" />
      <text class="t-sm t-mono t-b t-start" x="36" y="38">Program.cs</text>

      <rect class="n-info" x="40" y="52" width="640" height="34" rx="6" />
      <text class="t-xs t-on-info" x="360" y="69">üst düzey deyimler (C# 9): dosyada her zaman en başta</text>

      <rect class="n" x="40" y="100" width="200" height="86" rx="6" />
      <text class="t-sm t-b" x="140" y="120">genel ad alanı</text>
      <text class="t-sm t-mono" x="140" y="146">class Kitap { }</text>
      <text class="t-xs t-muted" x="140" y="170">tam adı: Kitap</text>

      <rect class="n-danger" x="40" y="200" width="200" height="100" rx="6" />
      <text class="t-sm t-b t-on-danger" x="140" y="222">deyimlerden önce sınıf</text>
      <text class="t-xs t-mono t-on-danger" x="140" y="248">error CS8803</text>
      <text class="t-xs t-on-danger" x="140" y="272">deyimler önce gelmeli</text>

      <rect class="n-strong" x="260" y="100" width="420" height="200" rx="8" />
      <text class="t-sm t-mono t-b t-start" x="276" y="118">namespace Okul { ... }</text>

      <rect class="n-accent" x="276" y="132" width="388" height="154" rx="6" />
      <text class="t-sm t-mono t-b t-on-accent t-start" x="290" y="150">class Ders</text>
      <text class="t-xs t-mono t-on-accent t-end" x="650" y="150">tam adı: Okul.Ders</text>

      <rect class="n-tip" x="290" y="166" width="170" height="104" rx="6" />
      <text class="t-sm t-mono t-b t-on-tip" x="375" y="190">class Sinav</text>
      <text class="t-xs t-on-tip" x="375" y="216">iç içe tür</text>
      <text class="t-xs t-mono t-on-tip" x="375" y="242">Okul.Ders+Sinav</text>

      <rect class="n-danger" x="476" y="166" width="174" height="104" rx="6" />
      <text class="t-sm t-mono t-on-danger" x="563" y="190">void Metot()</text>
      <text class="t-sm t-mono t-on-danger" x="563" y="216">{ class Yerel }</text>
      <text class="t-xs t-on-danger" x="563" y="242">metotta sınıf olmaz</text>
    </svg>
  </DiagramFrame>
</template>
