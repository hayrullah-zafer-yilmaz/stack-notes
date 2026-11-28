<template>
  <DiagramFrame caption="Katman yığını: framework ya da kütüphane isteğe bağlı bir ara katmandır. Vanilla yaklaşımda uygulama kodu bu katmanı atlar ve doğrudan dilin çekirdeğini ve tarayıcının Web API'lerini kullanır. Framework kullansanız da en altta çalışan şey yine vanilla JavaScript'tir.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="vs-title vs-desc">
      <title id="vs-title">Vanilla JavaScript katman yığını</title>
      <desc id="vs-desc">Yukarıdan aşağıya dört katman: uygulama kodunuz, isteğe bağlı framework veya kütüphane, vanilla JavaScript (ECMAScript çekirdeği ve Web API'leri) ve tarayıcı. Soldaki kesikli ok, vanilla yaklaşımda uygulama kodunun framework katmanını atlayıp doğrudan vanilla JavaScript katmanına indiğini gösterir.</desc>
      <defs>
        <marker id="vs-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="140" y="20" width="560" height="56" rx="6" />
      <text class="t-b" x="420" y="40">Uygulama kodunuz</text>
      <text class="t-sm t-muted" x="420" y="60">app.js · iş mantığı · arayüz durumu</text>

      <rect class="n-ghost" x="140" y="92" width="560" height="50" rx="6" />
      <text class="t-b" x="420" y="109">Framework / kütüphane (isteğe bağlı)</text>
      <text class="t-sm t-muted" x="420" y="128">React · Vue · Angular · Svelte · jQuery</text>

      <rect class="n-accent" x="140" y="158" width="560" height="100" rx="6" />
      <text class="t-b t-on-accent" x="420" y="176">Vanilla JavaScript</text>
      <rect class="n-plain" x="156" y="192" width="256" height="52" rx="6" />
      <text class="t-sm t-b" x="284" y="209">ECMAScript çekirdeği</text>
      <text class="t-xs t-muted" x="284" y="229">Array · Promise · class · import</text>
      <rect class="n-plain" x="428" y="192" width="256" height="52" rx="6" />
      <text class="t-sm t-b" x="556" y="209">Web API'leri</text>
      <text class="t-xs t-muted" x="556" y="229">DOM · fetch · olaylar · Storage</text>

      <rect class="n-strong" x="140" y="274" width="560" height="50" rx="6" />
      <text class="t-b" x="420" y="291">Tarayıcı</text>
      <text class="t-sm t-muted" x="420" y="310">JavaScript motoru · render motoru · ağ katmanı</text>

      <path class="l-accent l-dash" d="M140 48 H100 V218 H150" marker-end="url(#vs-ah-accent)" />
      <text class="t-sm t-b t-accent" x="56" y="124">Vanilla</text>
      <text class="t-sm t-b t-accent" x="56" y="142">yaklaşım</text>
    </svg>
  </DiagramFrame>
</template>
