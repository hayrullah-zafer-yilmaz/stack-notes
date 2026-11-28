<template>
  <DiagramFrame caption="Node.js (libuv) olay döngüsünün altı fazı. Her fazın kendi FIFO callback kuyruğu vardır. Her callback'ten sonra önce process.nextTick kuyruğu, ardından Promise mikro görev kuyruğu tamamen boşaltılır. Bekleyen hiçbir iş kalmadığında döngü biter ve süreç sonlanır.">
    <svg viewBox="0 0 720 430" role="img" aria-labelledby="nel-title nel-desc">
      <title id="nel-title">Node.js olay döngüsü fazları</title>
      <desc id="nel-desc">Solda alt alta altı faz: timers, pending callbacks, idle prepare, poll, check, close callbacks. Sondan başa dönen bir ok döngüyü gösterir. Sağda her callback'ten sonra boşaltılan iki kuyruk: process.nextTick ve Promise mikro görevleri. Altta döngünün bittiği durum.</desc>
      <defs>
        <marker id="nel-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="nel-ah-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="40" y="14" width="300" height="36" rx="6" />
      <text class="t-sm" x="190" y="32">Ana modül (senkron kod) çalışır</text>
      <path class="l" d="M190 50 V70" marker-end="url(#nel-ah)" />

      <rect class="n" x="40" y="72" width="300" height="44" rx="6" />
      <text class="t-sm t-b t-mono" x="190" y="87">timers</text>
      <text class="t-xs t-muted" x="190" y="104">Süresi dolan setTimeout · setInterval</text>
      <path class="l" d="M190 116 V130" marker-end="url(#nel-ah)" />

      <rect class="n" x="40" y="132" width="300" height="44" rx="6" />
      <text class="t-sm t-b t-mono" x="190" y="147">pending callbacks</text>
      <text class="t-xs t-muted" x="190" y="164">Ertelenmiş bazı sistem callback'leri</text>
      <path class="l" d="M190 176 V190" marker-end="url(#nel-ah)" />

      <rect class="n" x="40" y="192" width="300" height="44" rx="6" />
      <text class="t-sm t-b t-mono" x="190" y="207">idle, prepare</text>
      <text class="t-xs t-muted" x="190" y="224">Yalnızca iç kullanım</text>
      <path class="l" d="M190 236 V250" marker-end="url(#nel-ah)" />

      <rect class="n-accent" x="40" y="252" width="300" height="44" rx="6" />
      <text class="t-sm t-b t-mono t-on-accent" x="190" y="267">poll</text>
      <text class="t-xs t-on-accent" x="190" y="284">Yeni I/O olaylarını bekle ve işle</text>
      <path class="l" d="M190 296 V310" marker-end="url(#nel-ah)" />

      <rect class="n" x="40" y="312" width="300" height="44" rx="6" />
      <text class="t-sm t-b t-mono" x="190" y="327">check</text>
      <text class="t-xs t-muted" x="190" y="344">setImmediate callback'leri</text>
      <path class="l" d="M190 356 V370" marker-end="url(#nel-ah)" />

      <rect class="n" x="40" y="372" width="300" height="44" rx="6" />
      <text class="t-sm t-b t-mono" x="190" y="387">close callbacks</text>
      <text class="t-xs t-muted" x="190" y="404">socket.on('close') gibi kapanışlar</text>

      <path class="l" d="M40 394 H22 V94 H38" marker-end="url(#nel-ah)" />

      <rect class="n-warn" x="400" y="72" width="300" height="200" rx="10" />
      <text class="t-b t-on-warn" x="550" y="96">Her callback'ten sonra</text>
      <rect class="n-plain" x="416" y="116" width="268" height="48" rx="6" />
      <text class="t-sm t-b" x="550" y="132">1. process.nextTick kuyruğu</text>
      <text class="t-xs t-muted" x="550" y="150">Node.js'e özgü, en yüksek öncelik</text>
      <rect class="n-plain" x="416" y="176" width="268" height="48" rx="6" />
      <text class="t-sm t-b" x="550" y="192">2. Promise mikro görevleri</text>
      <text class="t-xs t-muted" x="550" y="210">then · catch · finally · queueMicrotask</text>
      <text class="t-xs t-on-warn" x="550" y="248">İkisi de boşalınca sıradaki callback</text>

      <path class="l-warn l-dash" d="M340 214 H370 V172 H398" marker-end="url(#nel-ah-warn)" />

      <rect class="n-ghost" x="400" y="312" width="300" height="60" rx="6" />
      <text class="t-sm t-b" x="550" y="332">Bekleyen iş kalmadıysa</text>
      <text class="t-xs t-muted" x="550" y="352">Döngü biter, süreç sonlanır</text>
      <path class="l l-dash" d="M340 394 H370 V342 H398" marker-end="url(#nel-ah)" />
    </svg>
  </DiagramFrame>
</template>
