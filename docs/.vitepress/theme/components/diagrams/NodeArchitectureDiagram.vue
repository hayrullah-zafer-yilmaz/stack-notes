<template>
  <DiagramFrame caption="Node.js'in katmanları. Sizin kodunuz node:fs, node:http gibi çekirdek modülleri çağırır; bu modüller C++ bağlamaları üzerinden V8'e, libuv'ye ve diğer C/C++ kütüphanelerine ulaşır. libuv, işletim sisteminin asenkron I/O mekanizmalarını tek bir olay döngüsü arkasında birleştirir.">
    <svg viewBox="0 0 720 420" role="img" aria-labelledby="na-title na-desc">
      <title id="na-title">Node.js mimarisi</title>
      <desc id="na-desc">Yukarıdan aşağı katmanlar: uygulama kodu, Node.js çekirdek kütüphanesi, C++ bağlamaları, ardından yan yana V8, libuv ve diğer bağımlılıklar, en altta işletim sistemi.</desc>
      <defs>
        <marker id="na-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="20" width="680" height="50" rx="6" />
      <text class="t-b" x="360" y="38">Sizin JavaScript kodunuz</text>
      <text class="t-xs t-muted" x="360" y="56">Uygulama + node_modules içindeki npm paketleri</text>

      <path class="l" d="M360 70 V88" marker-start="url(#na-ah)" marker-end="url(#na-ah)" />

      <rect class="n-accent" x="20" y="90" width="680" height="56" rx="6" />
      <text class="t-b t-on-accent" x="360" y="109">Node.js çekirdek kütüphanesi (lib/*.js)</text>
      <text class="t-xs t-mono t-on-accent" x="360" y="129">node:fs · node:http · node:events · node:stream · node:crypto …</text>

      <path class="l" d="M360 146 V164" marker-start="url(#na-ah)" marker-end="url(#na-ah)" />

      <rect class="n-strong" x="20" y="166" width="680" height="50" rx="6" />
      <text class="t-b" x="360" y="184">C++ bağlamaları (bindings)</text>
      <text class="t-xs t-muted" x="360" y="202">JavaScript çağrılarını C/C++ fonksiyonlarına çevirir · Node-API eklentileri de buradan bağlanır</text>

      <path class="l" d="M120 216 V234" marker-start="url(#na-ah)" marker-end="url(#na-ah)" />
      <path class="l" d="M350 216 V234" marker-start="url(#na-ah)" marker-end="url(#na-ah)" />
      <path class="l" d="M590 216 V234" marker-start="url(#na-ah)" marker-end="url(#na-ah)" />

      <rect class="n-info" x="20" y="236" width="200" height="100" rx="6" />
      <text class="t-lg t-on-info" x="120" y="262">V8</text>
      <text class="t-sm t-on-info" x="120" y="286">JavaScript motoru</text>
      <text class="t-xs t-on-info" x="120" y="308">Ayrıştırma · JIT · GC</text>

      <rect class="n-tip" x="240" y="236" width="220" height="100" rx="6" />
      <text class="t-lg t-on-tip" x="350" y="262">libuv</text>
      <text class="t-sm t-on-tip" x="350" y="286">Olay döngüsü · asenkron I/O</text>
      <text class="t-xs t-on-tip" x="350" y="308">İş parçacığı havuzu (varsayılan 4)</text>

      <rect class="n" x="480" y="236" width="220" height="100" rx="6" />
      <text class="t-b" x="590" y="262">Diğer bağımlılıklar</text>
      <text class="t-xs t-mono t-muted" x="590" y="286">llhttp · c-ares · OpenSSL</text>
      <text class="t-xs t-mono t-muted" x="590" y="308">zlib · simdutf · undici · ICU</text>

      <path class="l" d="M350 336 V354" marker-start="url(#na-ah)" marker-end="url(#na-ah)" />

      <rect class="n-ghost" x="20" y="356" width="680" height="50" rx="6" />
      <text class="t-b" x="360" y="374">İşletim sistemi</text>
      <text class="t-xs t-muted" x="360" y="392">epoll (Linux) · kqueue (macOS, BSD) · IOCP (Windows) · dosya sistemi · ağ · süreçler</text>
    </svg>
  </DiagramFrame>
</template>
