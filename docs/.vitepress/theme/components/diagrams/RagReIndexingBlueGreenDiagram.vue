<template>
  <DiagramFrame caption="Mavi-yeşil yeniden indeksleme. Mavi indeks trafiğe hizmet ederken yeşil indeks bir anlık görüntüden doldurulur. Doldurma sürerken kaynakta değişen, eklenen ve silinen belgeler bir yetişme turuyla yeşile uygulanır; silmeler de dahil. Doğrulamadan sonra takma ad tek bir atomik işlemle yeşile geçer. Mavi bir süre geri dönüş için saklanır ama silmeler ona da uygulanır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r06k-title r06k-desc">
      <title id="r06k-title">Mavi-yeşil yeniden indekslemenin zaman çizelgesi</title>
      <desc id="r06k-desc">Dört şerit, soldan sağa zaman. Kaynak şeridinde doldurma sırasında bir güncelleme, bir ekleme ve bir silme olur. Mavi şerit geçiş anına kadar üretimdedir ve artımlı turlarla güncel kalır, sonra geri dönüş yedeği olur ve en sonda silinir. Yeşil şerit anlık görüntüden doldurma, yetişme ve doğrulama adımlarından geçer, geçiş anından sonra üretime alınır. Takma ad şeridi geçişe kadar maviyi, sonra yeşili gösterir. Geçiş anı dikey kesikli bir çizgiyle işaretlidir.</desc>

      <text class="t-xs t-b t-end" x="110" y="42">kaynak</text>
      <path class="l l-thin" d="M120 42 H700" />
      <circle class="n-warn" cx="230" cy="42" r="6" />
      <circle class="n-info" cx="280" cy="42" r="6" />
      <circle class="n-danger" cx="330" cy="42" r="6" />
      <text class="t-xs t-muted" x="280" y="22">1 güncelleme, 1 ekleme, 1 silme</text>

      <text class="t-xs t-b t-end" x="110" y="86">mavi (v1)</text>
      <rect class="n-tip" x="120" y="74" width="398" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="319" y="86">üretim: artımlı turlarla güncel</text>
      <rect class="n-ghost" x="522" y="74" width="140" height="24" rx="4" />
      <text class="t-xs t-muted" x="592" y="86">geri dönüş yedeği</text>
      <text class="t-xs t-muted t-start" x="668" y="86">sil</text>

      <text class="t-xs t-b t-end" x="110" y="130">yeşil (v2)</text>
      <rect class="n-warn" x="160" y="118" width="218" height="24" rx="4" />
      <text class="t-xs t-on-warn" x="269" y="130">doldurma (anlık görüntüden)</text>
      <rect class="n-info" x="382" y="118" width="64" height="24" rx="4" />
      <text class="t-xs t-on-info" x="414" y="130">yetişme</text>
      <rect class="n-accent" x="450" y="118" width="68" height="24" rx="4" />
      <text class="t-xs t-on-accent" x="484" y="130">doğrulama</text>
      <rect class="n-tip" x="522" y="118" width="178" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="611" y="130">üretim</text>

      <text class="t-xs t-b t-end" x="110" y="174">takma ad</text>
      <rect class="n-plain" x="120" y="162" width="398" height="24" rx="4" />
      <text class="t-xs t-mono" x="319" y="174">uretim → mavi</text>
      <rect class="n-plain" x="522" y="162" width="178" height="24" rx="4" />
      <text class="t-xs t-mono" x="611" y="174">uretim → yeşil</text>

      <path class="l-accent l-dash" d="M520 60 V196" />
      <text class="t-xs t-b t-accent" x="520" y="212">atomik geçiş</text>

      <path class="l-axis" d="M120 232 H700" />
      <path class="l l-thin" d="M160 228 V236" />
      <path class="l l-thin" d="M382 228 V236" />
      <path class="l l-thin" d="M520 228 V236" />
      <text class="t-xs t-muted" x="160" y="252">anlık görüntü</text>
      <text class="t-xs t-muted" x="382" y="252">yetişme turu</text>
      <text class="t-xs t-muted t-end" x="700" y="252">zaman →</text>
    </svg>
  </DiagramFrame>
</template>
