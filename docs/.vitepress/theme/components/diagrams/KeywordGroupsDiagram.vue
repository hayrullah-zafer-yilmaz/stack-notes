<template>
  <DiagramFrame caption="ECMAScript'in anahtar sözcükleri görevlerine göre gruplanmış halde. Yıldızlı (*) sözcükler bağlamsal anahtar sözcüklerdir: yalnızca dilbilgisinin onları beklediği yerde anahtar sözcük olurlar, başka yerlerde (çoğu zaman) ad olarak kullanılabilirler. true, false ve null teknik olarak değişmezdir (literal); this ve super ise ifade içinde değer üreten sözcüklerdir.">
    <svg viewBox="0 0 720 452" role="img" aria-labelledby="b4-title b4-desc">
      <title id="b4-title">Anahtar sözcüklerin görevlerine göre grupları</title>
      <desc id="b4-desc">Dokuz kart üç sütun ve üç satırda dizilidir: bildirim, kontrol akışı, döngü, hata yönetimi, operatör sözcükleri, modül, sınıf, değer sözcükleri, eşzamansızlık ve üreteçler. Altta tam genişlikte bir kart diğer sözcükleri listeler: with, debugger, enum, new.target ve import.meta. En altta yıldız işaretinin bağlamsal anahtar sözcük anlamına geldiğini söyleyen açıklama vardır.</desc>

      <rect class="n-accent" x="20" y="20" width="220" height="100" rx="8" />
      <text class="t-sm t-b t-on-accent" x="130" y="40">Bildirim</text>
      <text class="t-xs t-mono t-on-accent" x="130" y="66">var · let* · const</text>
      <text class="t-xs t-mono t-on-accent" x="130" y="84">function · class</text>
      <text class="t-xs t-mono t-on-accent" x="130" y="102">async* function</text>

      <rect class="n" x="250" y="20" width="220" height="100" rx="8" />
      <text class="t-sm t-b" x="360" y="40">Kontrol akışı</text>
      <text class="t-xs t-mono" x="360" y="66">if · else · switch</text>
      <text class="t-xs t-mono" x="360" y="84">case · default · break</text>
      <text class="t-xs t-mono" x="360" y="102">continue · return</text>

      <rect class="n" x="480" y="20" width="220" height="100" rx="8" />
      <text class="t-sm t-b" x="590" y="40">Döngü</text>
      <text class="t-xs t-mono" x="590" y="66">for · while · do</text>
      <text class="t-xs t-mono" x="590" y="84">for … in · for … of*</text>
      <text class="t-xs t-mono" x="590" y="102">for await … of</text>

      <rect class="n" x="20" y="132" width="220" height="100" rx="8" />
      <text class="t-sm t-b" x="130" y="152">Hata yönetimi</text>
      <text class="t-xs t-mono" x="130" y="178">try · catch · finally</text>
      <text class="t-xs t-mono" x="130" y="196">throw</text>

      <rect class="n-info" x="250" y="132" width="220" height="100" rx="8" />
      <text class="t-sm t-b t-on-info" x="360" y="152">Operatör sözcükleri</text>
      <text class="t-xs t-mono t-on-info" x="360" y="178">typeof · instanceof · in</text>
      <text class="t-xs t-mono t-on-info" x="360" y="196">new · delete · void</text>
      <text class="t-xs t-mono t-on-info" x="360" y="214">await · yield</text>

      <rect class="n" x="480" y="132" width="220" height="100" rx="8" />
      <text class="t-sm t-b" x="590" y="152">Modül</text>
      <text class="t-xs t-mono" x="590" y="178">import · export</text>
      <text class="t-xs t-mono" x="590" y="196">default · as* · from*</text>

      <rect class="n" x="20" y="244" width="220" height="100" rx="8" />
      <text class="t-sm t-b" x="130" y="264">Sınıf</text>
      <text class="t-xs t-mono" x="130" y="290">class · extends · super</text>
      <text class="t-xs t-mono" x="130" y="308">static* · get* · set*</text>

      <rect class="n-ghost" x="250" y="244" width="220" height="100" rx="8" />
      <text class="t-sm t-b" x="360" y="264">Değer sözcükleri</text>
      <text class="t-xs t-mono" x="360" y="290">true · false · null</text>
      <text class="t-xs t-muted" x="360" y="308">(teknik olarak literal)</text>
      <text class="t-xs t-mono" x="360" y="326">this · super</text>

      <rect class="n-tip" x="480" y="244" width="220" height="100" rx="8" />
      <text class="t-sm t-b t-on-tip" x="590" y="264">Eşzamansızlık ve üreteç</text>
      <text class="t-xs t-mono t-on-tip" x="590" y="290">async* · await</text>
      <text class="t-xs t-mono t-on-tip" x="590" y="308">function* · yield</text>

      <rect class="n" x="20" y="356" width="680" height="56" rx="8" />
      <text class="t-sm t-b t-start" x="36" y="374">Diğer</text>
      <text class="t-xs t-mono t-start" x="36" y="396">with · debugger · enum (henüz görevi yok) · new.target* · import.meta*</text>

      <text class="t-xs t-muted t-start" x="20" y="434">* bağlamsal anahtar sözcük (contextual keyword): yalnızca belirli bir dilbilgisi konumunda anahtar sözcüktür.</text>
    </svg>
  </DiagramFrame>
</template>
