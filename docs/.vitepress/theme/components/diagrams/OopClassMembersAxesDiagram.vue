<template>
  <DiagramFrame caption="Sınıf üyelerinin iki ekseni. Yatay eksen üyenin veri mi davranış mı olduğunu, dikey eksen her nesnede ayrı mı yoksa sınıfta tek kopya mı bulunduğunu söyler. Özellikler ve dizinleyiciler dışarıdan veri gibi okunur, içeride metottur. Sabitler her zaman statiktir; iç içe türler ise bu eksenlerin dışında kalır.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="c303a-title c303a-desc">
      <title id="c303a-title">Veri ve davranış, örnek ve statik eksenlerinde üye türleri</title>
      <desc id="c303a-desc">İki satır ve iki sütunlu bir tablo. Sütunlar veri ve davranış, satırlar örnek ve statik. Örnek ve veri hücresinde alanlar, özellikler ve dizinleyiciler; örnek ve davranış hücresinde metotlar, yapıcılar, olaylar ve sonlandırıcı; statik ve veri hücresinde statik alanlar, statik özellikler ve sabitler; statik ve davranış hücresinde statik metotlar, statik yapıcı, statik olaylar ve operatörler var. Altta iç içe türlerin eksenlerin dışında olduğu notu.</desc>

      <text class="t-sm t-b" x="295" y="32">veri (durum)</text>
      <text class="t-sm t-b" x="565" y="32">davranış</text>

      <rect class="n-strong" x="20" y="50" width="130" height="120" rx="6" />
      <text class="t-sm t-b" x="85" y="100">örnek</text>
      <text class="t-xs t-muted" x="85" y="122">her nesnede ayrı</text>

      <rect class="n-strong" x="20" y="180" width="130" height="120" rx="6" />
      <text class="t-sm t-b" x="85" y="230">statik</text>
      <text class="t-xs t-muted" x="85" y="252">sınıfta tek kopya</text>

      <rect class="n-info" x="160" y="50" width="270" height="120" rx="6" />
      <text class="t-sm t-on-info" x="295" y="74">alanlar</text>
      <text class="t-sm t-on-info" x="295" y="96">özellikler *</text>
      <text class="t-sm t-on-info" x="295" y="118">dizinleyiciler *</text>
      <text class="t-xs t-mono t-on-info" x="295" y="148">_derece, Derece, this[...]</text>

      <rect class="n-tip" x="440" y="50" width="260" height="120" rx="6" />
      <text class="t-sm t-on-tip" x="570" y="70">metotlar</text>
      <text class="t-sm t-on-tip" x="570" y="90">yapıcılar</text>
      <text class="t-sm t-on-tip" x="570" y="110">olaylar</text>
      <text class="t-sm t-on-tip" x="570" y="130">sonlandırıcı</text>
      <text class="t-xs t-mono t-on-tip" x="570" y="154">Artir(), Degisti, ~Sicaklik()</text>

      <rect class="n-info" x="160" y="180" width="270" height="120" rx="6" />
      <text class="t-sm t-on-info" x="295" y="204">statik alanlar</text>
      <text class="t-sm t-on-info" x="295" y="226">statik özellikler *</text>
      <text class="t-sm t-on-info" x="295" y="248">sabitler (her zaman statik)</text>
      <text class="t-xs t-mono t-on-info" x="295" y="278">OlcumSayisi, MutlakSifir</text>

      <rect class="n-tip" x="440" y="180" width="260" height="120" rx="6" />
      <text class="t-sm t-on-tip" x="570" y="200">statik metotlar</text>
      <text class="t-sm t-on-tip" x="570" y="220">statik yapıcı</text>
      <text class="t-sm t-on-tip" x="570" y="240">statik olaylar</text>
      <text class="t-sm t-on-tip" x="570" y="260">operatörler (çoğu statik)</text>
      <text class="t-xs t-mono t-on-tip" x="570" y="284">operator +, static Sicaklik()</text>

      <text class="t-xs t-muted t-start" x="20" y="322">* dışarıdan veri gibi okunur, içeride metottur.</text>
      <text class="t-xs t-muted t-end" x="700" y="322">iç içe türler eksenlerin dışında: Sicaklik.Olcer</text>
    </svg>
  </DiagramFrame>
</template>
