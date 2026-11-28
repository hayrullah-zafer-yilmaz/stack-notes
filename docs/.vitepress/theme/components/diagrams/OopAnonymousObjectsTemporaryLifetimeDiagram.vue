<template>
  <DiagramFrame caption="C++'ta geçici nesnelerin ömrü. Bir ifadenin içinde oluşan geçici nesne, o tam ifade bitince yok edilir. const referansa bağlanan geçici nesne, referansın kapsamı bitene kadar yaşar. string_view gibi ömrü uzatmayan bir görünüme bağlanan geçici nesne ise yine ifadenin sonunda yok edilir ve görünüm artık var olmayan bir belleği gösterir.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="c414b-title c414b-desc">
      <title id="c414b-title">C++ geçici nesnelerinin ömrü</title>
      <desc id="c414b-desc">Üç satırlık bir zaman çizelgesi. Üstte üç sütun başlığı var: ifade, sonraki satırlar ve kapsam sonu. Birinci satırda Iz("geçici").deger() + 1 ifadesindeki nesnenin çubuğu yalnızca ifade sütununu kaplıyor. İkinci satırda const referansa bağlanan nesnenin çubuğu kapsam sonuna kadar uzanıyor. Üçüncü satırda string_view'a bağlanan geçici string'in çubuğu ifade sütununda bitiyor; ondan sonra kesik kırmızı bir çizgi, görünümün artık yok edilmiş belleği gösterdiğini anlatıyor.</desc>

      <text class="t-xs t-b" x="300" y="30">ifade</text>
      <text class="t-xs t-b" x="490" y="30">sonraki satırlar</text>
      <text class="t-xs t-b" x="660" y="30">kapsam sonu</text>
      <path class="l-axis" d="M260 42 H700" />
      <path class="l l-thin l-dash" d="M340 42 V240" />
      <path class="l l-thin l-dash" d="M640 42 V240" />

      <text class="t-xs t-mono t-start" x="20" y="84">Iz("geçici").deger() + 1</text>
      <rect class="n-accent" x="262" y="66" width="76" height="28" rx="5" />
      <text class="t-xs t-on-accent" x="300" y="84">yaşıyor</text>
      <text class="t-xs t-muted t-start" x="350" y="84">tam ifade bitince yok edildi</text>

      <text class="t-xs t-mono t-start" x="20" y="144">const Iz&amp; r = Iz("bağlı");</text>
      <rect class="n-tip" x="262" y="126" width="376" height="28" rx="5" />
      <text class="t-xs t-on-tip" x="450" y="144">const&amp; ömrü uzattı: r ile birlikte yaşıyor</text>
      <text class="t-xs t-muted" x="675" y="144">yok edildi</text>

      <text class="t-xs t-mono t-start" x="20" y="204">string_view ad = string(...);</text>
      <rect class="n-danger" x="262" y="186" width="76" height="28" rx="5" />
      <text class="t-xs t-on-danger" x="300" y="204">yaşıyor</text>
      <path class="l-danger l-dash" d="M340 200 H636" />
      <text class="t-xs t-danger" x="490" y="226">ad, yok edilmiş belleği gösteriyor</text>

      <text class="t-xs t-muted" x="360" y="258">Ömrü uzatan yalnızca doğrudan bağlanan bir referanstır; görünümler ve döndürülen referanslar uzatmaz.</text>
    </svg>
  </DiagramFrame>
</template>
