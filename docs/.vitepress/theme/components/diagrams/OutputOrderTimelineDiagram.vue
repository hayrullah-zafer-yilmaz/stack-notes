<template>
  <DiagramFrame caption="Örnek kodun zaman çizelgesi. Ana betik eşzamanlı olarak sonuna kadar çalışır ve 1 ile 2'yi yazar; bu sırada then ve queueMicrotask geri çağrılarını mikro görev kuyruğuna, setTimeout geri çağrısını görev kuyruğuna ekler. Çağrı yığını boşalınca önce bütün mikro görevler (3, 4), sonra sıradaki görev (5) çalışır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="f13-title f13-desc">
      <title id="f13-title">Eşzamanlı kod, mikro görevler ve görevlerin çıktı sırası</title>
      <desc id="f13-desc">Üç sütunlu yatay zaman çizelgesi: eşzamanlı kod, bütün mikro görevler, sıradaki görev. Çağrı yığını satırında önce ana betik, sonra then, sonra queueMicrotask, en son setTimeout geri çağrısı çalışır. Ana betikten kesikli oklar mikro görev kuyruğuna iki öğe, görev kuyruğuna bir öğe ekler. En altta konsol çıktısı soldan sağa 1, 2, 3, 4, 5 sırasıyla gösterilir.</desc>
      <defs>
        <marker id="f13-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="250" y="16">1. eşzamanlı kod</text>
      <text class="t-sm t-b" x="460" y="16">2. bütün mikro görevler</text>
      <text class="t-sm t-b" x="640" y="16">3. sıradaki görev</text>
      <path class="l-axis l-thin" d="M160 28 H340 M350 28 H570 M580 28 H700" />

      <text class="t-sm t-b t-start" x="20" y="62">Çağrı yığını</text>
      <text class="t-xs t-start t-muted" x="20" y="140">Mikro görev kuyruğu</text>
      <text class="t-xs t-start t-muted" x="20" y="190">Görev kuyruğu</text>

      <rect class="n-accent" x="160" y="40" width="180" height="46" rx="6" />
      <text class="t-sm t-b t-on-accent" x="250" y="56">ana betik</text>
      <text class="t-xs t-on-accent" x="250" y="74">yazar: 1, 2</text>

      <rect class="n-tip" x="350" y="40" width="105" height="46" rx="6" />
      <text class="t-sm t-b t-on-tip" x="402" y="56">then</text>
      <text class="t-xs t-on-tip" x="402" y="74">yazar: 3</text>

      <rect class="n-tip" x="465" y="40" width="105" height="46" rx="6" />
      <text class="t-sm t-b t-on-tip" x="517" y="56">queueMicrotask</text>
      <text class="t-xs t-on-tip" x="517" y="74">yazar: 4</text>

      <rect class="n-info" x="580" y="40" width="120" height="46" rx="6" />
      <text class="t-sm t-b t-on-info" x="640" y="56">setTimeout</text>
      <text class="t-xs t-on-info" x="640" y="74">yazar: 5</text>

      <path class="l-axis l-thin l-dash" d="M160 140 H570" />
      <path class="l-axis l-thin l-dash" d="M160 190 H700" />

      <rect class="n-plain" x="350" y="128" width="105" height="24" rx="4" />
      <text class="t-xs t-mono" x="402" y="140">then</text>
      <rect class="n-plain" x="465" y="128" width="105" height="24" rx="4" />
      <text class="t-xs t-mono" x="517" y="140">queueMicrotask</text>
      <rect class="n-plain" x="580" y="178" width="120" height="24" rx="4" />
      <text class="t-xs t-mono" x="640" y="190">setTimeout</text>

      <path class="l l-dash" d="M290 86 V140 H346" marker-end="url(#f13-ah)" />
      <path class="l l-dash" d="M210 86 V190 H576" marker-end="url(#f13-ah)" />
      <text class="t-xs t-muted t-start" x="216" y="110">sıraya ekler</text>

      <path class="l" d="M402 128 V90" marker-end="url(#f13-ah)" />
      <path class="l" d="M517 128 V90" marker-end="url(#f13-ah)" />
      <path class="l" d="M640 178 V90" marker-end="url(#f13-ah)" />

      <text class="t-sm t-b t-start" x="20" y="240">Konsol</text>
      <rect class="n-plain" x="160" y="226" width="540" height="30" rx="6" />
      <text class="t-sm t-mono" x="215" y="241">1</text>
      <text class="t-sm t-mono" x="290" y="241">2</text>
      <text class="t-sm t-mono" x="402" y="241">3</text>
      <text class="t-sm t-mono" x="517" y="241">4</text>
      <text class="t-sm t-mono" x="640" y="241">5</text>

      <path class="l" d="M160 276 H700" marker-end="url(#f13-ah)" />
      <text class="t-xs t-muted t-start" x="160" y="290">zaman</text>
      <text class="t-xs t-muted t-end" x="700" y="290">yazılış sırası 1, 5, 3, 4, 2 · çalışma sırası 1, 2, 3, 4, 5</text>
    </svg>
  </DiagramFrame>
</template>
