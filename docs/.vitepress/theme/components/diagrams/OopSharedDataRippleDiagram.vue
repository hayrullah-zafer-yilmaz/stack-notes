<template>
  <DiagramFrame caption="Prosedürel bir programda veri ortaktır ve kurallar veriye dokunan fonksiyonlara dağılmıştır. Yeni bir kural geldiğinde her fonksiyonun ayrı ayrı güncellenmesi gerekir; biri unutulursa program yine de derlenir ama yanlış çalışır. Veriye fonksiyon çağırmadan doğrudan yazan bir satırı ise hiçbir kural durduramaz.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="opb6-title opb6-desc">
      <title id="opb6-title">Paylaşılan veri ve değişikliğin dalga etkisi</title>
      <desc id="opb6-desc">Üstte yeni kural kutusu: dondurulmuş hesaptan para çıkmaz. Kuraldan dört kutuya kesikli oklar iner. ParaCek kutusunda kural eklenmiş, HavaleYap kutusunda kural unutulmuş, OtomatikOde kutusunda güncellenip güncellenmediği belirsiz, dördüncü kutuda ise bakiyeler dizisine doğrudan eksi beş bin yazan bir satır var. Dört kutudan da alttaki küresel veri kutusuna oklar gidiyor; kutuda sahipler, bakiyeler ve donduruldu dizileri yer alıyor.</desc>
      <defs>
        <marker id="opb6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opb6-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="160" y="14" width="400" height="38" rx="6" />
      <text class="t-sm t-b t-on-accent" x="360" y="33">Yeni kural: dondurulmuş hesaptan para çıkmaz</text>

      <path class="l-warn l-dash" d="M300 52 L95 88" marker-end="url(#opb6-ahw)" />
      <path class="l-warn l-dash" d="M340 52 L275 88" marker-end="url(#opb6-ahw)" />
      <path class="l-warn l-dash" d="M380 52 L455 88" marker-end="url(#opb6-ahw)" />
      <path class="l-warn l-dash" d="M420 52 L635 88" marker-end="url(#opb6-ahw)" />

      <rect class="n-tip" x="20" y="92" width="150" height="58" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="95" y="112">ParaCek</text>
      <text class="t-xs t-on-tip" x="95" y="134">✓ kural eklendi</text>

      <rect class="n-danger" x="200" y="92" width="150" height="58" rx="6" />
      <text class="t-sm t-b t-mono t-on-danger" x="275" y="112">HavaleYap</text>
      <text class="t-xs t-on-danger" x="275" y="134">✗ kural unutuldu</text>

      <rect class="n-warn" x="380" y="92" width="150" height="58" rx="6" />
      <text class="t-sm t-b t-mono t-on-warn" x="455" y="112">OtomatikOde</text>
      <text class="t-xs t-on-warn" x="455" y="134">? güncellendi mi</text>

      <rect class="n-danger" x="560" y="92" width="150" height="58" rx="6" />
      <text class="t-sm t-b t-on-danger" x="635" y="112">herhangi bir satır</text>
      <text class="t-xs t-mono t-on-danger" x="635" y="134">bakiyeler[1] = -5000</text>

      <path class="l" d="M95 150 L280 206" marker-end="url(#opb6-ah)" />
      <path class="l" d="M275 150 L330 206" marker-end="url(#opb6-ah)" />
      <path class="l" d="M455 150 L390 206" marker-end="url(#opb6-ah)" />
      <path class="l" d="M635 150 L440 206" marker-end="url(#opb6-ah)" />

      <rect class="n-strong" x="210" y="210" width="300" height="76" rx="6" />
      <text class="t-sm t-b" x="360" y="232">Küresel veri (paralel diziler)</text>
      <text class="t-xs t-mono" x="360" y="262">sahipler[]  bakiyeler[]  donduruldu[]</text>
    </svg>
  </DiagramFrame>
</template>
