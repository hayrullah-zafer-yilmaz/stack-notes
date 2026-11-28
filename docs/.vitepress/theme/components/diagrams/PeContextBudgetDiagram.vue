<template>
  <DiagramFrame caption="Sıkıştırılmış bir bağlamın düzeni. Sistem prompt'u her zaman aynen kalır. Sohbet geçmişinin eski kısmı kısa bir özete dönüşür, son birkaç tur aynen kalır. Uzun belgeden yalnızca son soruyla ilgili parçalar alınır ve sorunun hemen önüne konur. Pencerenin sonunda modelin cevabı için yer ayrılır.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="peg7-title peg7-desc">
      <title id="peg7-title">Bağlam penceresinin sıkıştırılmış düzeni</title>
      <desc id="peg7-desc">Üstte üç kaynak: sistem prompt'u, uzun sohbet geçmişi ve uzun belge. Altta bağlam penceresi: sistem prompt'u ve özet, son turlar, ilgili belge parçaları ve yeni soru, cevap payı. Sistem prompt'u aynen taşınır. Geçmişin eski kısmı özetlenir, son turlar aynen taşınır. Belgeden yalnızca ilgili parçalar alınır.</desc>
      <defs>
        <marker id="peg7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="30" width="110" height="50" rx="6" />
      <text class="t-xs t-b" x="75" y="48">Sistem prompt'u</text>
      <text class="t-xs t-muted" x="75" y="64">kısa</text>

      <rect class="n-strong" x="150" y="30" width="300" height="50" rx="6" />
      <text class="t-xs t-b" x="300" y="48">Uzun sohbet geçmişi</text>
      <text class="t-xs t-muted" x="300" y="64">eski turlar ... son turlar</text>

      <rect class="n-strong" x="480" y="30" width="220" height="50" rx="6" />
      <text class="t-xs t-b" x="590" y="48">Uzun belge</text>
      <text class="t-xs t-muted" x="590" y="64">çok sayıda paragraf</text>

      <path class="l" d="M75 80 V196" marker-end="url(#peg7-ah)" />
      <text class="t-xs t-muted t-start" x="82" y="138">aynen</text>
      <path class="l" d="M210 80 L185 196" marker-end="url(#peg7-ah)" />
      <text class="t-xs t-muted t-start" x="206" y="138">eskiler özetlenir</text>
      <path class="l" d="M400 80 L320 196" marker-end="url(#peg7-ah)" />
      <text class="t-xs t-muted t-start" x="368" y="138">son turlar aynen</text>
      <path class="l" d="M590 80 L470 196" marker-end="url(#peg7-ah)" />
      <text class="t-xs t-muted t-start" x="538" y="138">yalnızca ilgili parçalar</text>

      <rect class="n-accent" x="20" y="200" width="110" height="60" rx="4" />
      <text class="t-xs t-b t-on-accent" x="75" y="222">sistem</text>
      <text class="t-xs t-on-accent" x="75" y="240">prompt'u</text>
      <rect class="n-info" x="130" y="200" width="110" height="60" rx="4" />
      <text class="t-xs t-b t-on-info" x="185" y="222">özet</text>
      <text class="t-xs t-on-info" x="185" y="240">birkaç cümle</text>
      <rect class="n" x="240" y="200" width="160" height="60" rx="4" />
      <text class="t-xs t-b" x="320" y="222">son turlar</text>
      <text class="t-xs t-muted" x="320" y="240">kullanıcı + asistan</text>
      <rect class="n-tip" x="400" y="200" width="140" height="60" rx="4" />
      <text class="t-xs t-b t-on-tip" x="470" y="222">ilgili parçalar</text>
      <text class="t-xs t-on-tip" x="470" y="240">2 paragraf</text>
      <rect class="n-strong" x="540" y="200" width="70" height="60" rx="4" />
      <text class="t-xs t-b" x="575" y="222">yeni</text>
      <text class="t-xs" x="575" y="240">soru</text>
      <rect class="n-ghost" x="610" y="200" width="90" height="60" rx="4" />
      <text class="t-xs t-b t-muted" x="655" y="222">cevap</text>
      <text class="t-xs t-muted" x="655" y="240">payı</text>

      <path class="l l-thin" d="M20 274 V282 H700 V274" />
      <text class="t-xs t-muted" x="360" y="296">bağlam penceresi bütçesi</text>
    </svg>
  </DiagramFrame>
</template>
