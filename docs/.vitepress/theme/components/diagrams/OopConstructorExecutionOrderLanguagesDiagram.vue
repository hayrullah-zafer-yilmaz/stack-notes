<template>
  <DiagramFrame caption="Türetilmiş bir nesne kurulurken örnek adımlarının yukarıdan aşağı sırası. C#'ta türetilmiş sınıfın alan başlatıcıları tabandan önce, Java'da sonra çalışır. C++'ta taban tam kurulur, sonra türetilmiş sınıfın üyeleri bildirim sırasıyla başlatılır. Swift'te türetilmiş sınıf kendi özelliklerini super.init'ten önce atar. Alt satır, taban yapıcıdan çağrılan ezilebilir bir metodun ne gördüğünü gösteriyor.">
    <svg viewBox="0 0 720 324" role="img" aria-labelledby="c509b-title c509b-desc">
      <title id="c509b-title">Dört dilde kurulum sırası ve taban yapıcıdan sanal çağrı</title>
      <desc id="c509b-desc">Dört sütun var: C#, Java, C++ ve Swift. C#: türetilmiş alan başlatıcıları, taban alan başlatıcıları, taban yapıcı gövdesi, türetilmiş yapıcı gövdesi, nesne başlatıcı. Java: taban alan başlatıcıları, taban yapıcı gövdesi, türetilmiş alan başlatıcıları, türetilmiş yapıcı gövdesi. C++: taban üyeleri, taban yapıcı gövdesi, türetilmiş üyeler bildirim sırasıyla, türetilmiş yapıcı gövdesi. Swift: türetilmiş özellikler atanır, taban özellikler atanır, 1. aşama biter, taban gövdesinin kalanı, türetilmiş gövdenin kalanı. Alt satırda taban yapıcıdan sanal çağrının sonucu: C# ezen metot çalışır ama gövde atamaları yok; Java ezen metot çalışır, alanlar 0 ya da null; C++ taban sürümü çalışır, ezen metot çağrılmaz; Swift ezen metot çalışır, özellikler hazır.</desc>

      <rect class="n-strong" x="20" y="8" width="152" height="28" rx="6" />
      <text class="t-sm t-b" x="96" y="22">C#</text>
      <rect class="n-strong" x="196" y="8" width="152" height="28" rx="6" />
      <text class="t-sm t-b" x="272" y="22">Java</text>
      <rect class="n-strong" x="372" y="8" width="152" height="28" rx="6" />
      <text class="t-sm t-b" x="448" y="22">C++</text>
      <rect class="n-strong" x="548" y="8" width="152" height="28" rx="6" />
      <text class="t-sm t-b" x="624" y="22">Swift</text>

      <rect class="n-info" x="20" y="48" width="152" height="26" rx="5" />
      <text class="t-xs t-on-info" x="96" y="61">alan başlatıcıları</text>
      <rect class="n-plain" x="20" y="80" width="152" height="26" rx="5" />
      <text class="t-xs" x="96" y="93">alan başlatıcıları</text>
      <rect class="n-plain" x="20" y="112" width="152" height="26" rx="5" />
      <text class="t-xs" x="96" y="125">yapıcı gövdesi</text>
      <rect class="n-info" x="20" y="144" width="152" height="26" rx="5" />
      <text class="t-xs t-on-info" x="96" y="157">yapıcı gövdesi</text>
      <rect class="n-accent" x="20" y="176" width="152" height="26" rx="5" />
      <text class="t-xs t-on-accent" x="96" y="189">nesne başlatıcı</text>

      <rect class="n-plain" x="196" y="48" width="152" height="26" rx="5" />
      <text class="t-xs" x="272" y="61">alan başlatıcıları</text>
      <rect class="n-plain" x="196" y="80" width="152" height="26" rx="5" />
      <text class="t-xs" x="272" y="93">yapıcı gövdesi</text>
      <rect class="n-info" x="196" y="112" width="152" height="26" rx="5" />
      <text class="t-xs t-on-info" x="272" y="125">alan başlatıcıları</text>
      <rect class="n-info" x="196" y="144" width="152" height="26" rx="5" />
      <text class="t-xs t-on-info" x="272" y="157">yapıcı gövdesi</text>

      <rect class="n-plain" x="372" y="48" width="152" height="26" rx="5" />
      <text class="t-xs" x="448" y="61">üyeler</text>
      <rect class="n-plain" x="372" y="80" width="152" height="26" rx="5" />
      <text class="t-xs" x="448" y="93">yapıcı gövdesi</text>
      <rect class="n-info" x="372" y="112" width="152" height="26" rx="5" />
      <text class="t-xs t-on-info" x="448" y="125">üyeler, bildirim sırası</text>
      <rect class="n-info" x="372" y="144" width="152" height="26" rx="5" />
      <text class="t-xs t-on-info" x="448" y="157">yapıcı gövdesi</text>

      <rect class="n-info" x="548" y="48" width="152" height="26" rx="5" />
      <text class="t-xs t-on-info" x="624" y="61">özellikler atanır</text>
      <rect class="n-plain" x="548" y="80" width="152" height="26" rx="5" />
      <text class="t-xs" x="624" y="93">özellikler atanır</text>
      <path class="l-dash" d="M552 125 L578 125" />
      <text class="t-xs t-muted" x="624" y="125">1. aşama biter</text>
      <path class="l-dash" d="M670 125 L696 125" />
      <rect class="n-plain" x="548" y="144" width="152" height="26" rx="5" />
      <text class="t-xs" x="624" y="157">gövdenin kalanı</text>
      <rect class="n-info" x="548" y="176" width="152" height="26" rx="5" />
      <text class="t-xs t-on-info" x="624" y="189">gövdenin kalanı</text>

      <text class="t-sm t-b" x="360" y="230">Taban yapıcıdan ezilebilir metot çağrılırsa</text>
      <rect class="n-warn" x="20" y="244" width="152" height="40" rx="6" />
      <text class="t-xs t-on-warn" x="96" y="257">ezen metot çalışır</text>
      <text class="t-xs t-on-warn" x="96" y="273">gövde atamaları yok</text>
      <rect class="n-warn" x="196" y="244" width="152" height="40" rx="6" />
      <text class="t-xs t-on-warn" x="272" y="257">ezen metot çalışır</text>
      <text class="t-xs t-on-warn" x="272" y="273">alanlar 0 ya da null</text>
      <rect class="n-warn" x="372" y="244" width="152" height="40" rx="6" />
      <text class="t-xs t-on-warn" x="448" y="257">taban sürümü çalışır</text>
      <text class="t-xs t-on-warn" x="448" y="273">ezen metot çağrılmaz</text>
      <rect class="n-tip" x="548" y="244" width="152" height="40" rx="6" />
      <text class="t-xs t-on-tip" x="624" y="257">ezen metot çalışır</text>
      <text class="t-xs t-on-tip" x="624" y="273">özellikler hazır</text>

      <rect class="n-plain" x="150" y="300" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="170" y="307">taban sınıfın adımı</text>
      <rect class="n-info" x="310" y="300" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="330" y="307">türetilmiş sınıfın adımı</text>
      <rect class="n-accent" x="490" y="300" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="510" y="307">nesne başlatıcı</text>
    </svg>
  </DiagramFrame>
</template>
