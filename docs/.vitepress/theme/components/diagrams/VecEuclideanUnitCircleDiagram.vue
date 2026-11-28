<template>
  <DiagramFrame caption="Birim uzunluktaki (uzunluğu 1 olan) vektörlerin uçları, yarıçapı 1 olan bir çemberin üzerindedir. İki ucu birleştiren kirişin uzunluğu Öklid uzaklığıdır ve yalnızca aradaki θ açısına bağlıdır: |a − b|² = 2 − 2 cos θ. Bu yüzden birim vektörlerde Öklid uzaklığına göre sıralamak, kosinüs benzerliğine göre sıralamakla aynı sonucu verir.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="vcc7-title vcc7-desc">
      <title id="vcc7-title">Birim vektörlerde Öklid uzaklığı ve kosinüs</title>
      <desc id="vcc7-desc">Solda yarıçapı 1 olan bir çember ve merkezden çıkan iki birim vektör a ve b; aralarında θ açısı, uçlarını birleştiren kesikli kiriş "|a − b|". Sağda bir tablo: θ = 0° iken uzaklık 0; 60° iken 1; 90° iken yaklaşık 1,41; 180° iken 2.</desc>
      <defs>
        <marker id="vcc7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcc7-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-axis" d="M30 170 H310 M170 310 V20" />
      <circle class="n-ghost" cx="170" cy="170" r="120" />
      <path class="l-accent" d="M170 170 L286 139" marker-end="url(#vcc7-ah)" />
      <path class="l-info" d="M170 170 L201 54" marker-end="url(#vcc7-ahi)" />
      <path class="l-warn l-dash" d="M286 139 L201 54" />
      <path class="l" d="M205 161 A36 36 0 0 0 179 135" />
      <text class="t-sm" x="207" y="133">θ</text>
      <text class="t-b t-accent t-start" x="296" y="143">a</text>
      <text class="t-b t-info" x="201" y="38">b</text>
      <text class="t-sm t-mono t-warn t-start" x="255" y="89">|a − b|</text>
      <text class="t-xs t-muted t-start" x="176" y="184">0</text>
      <text class="t-xs t-muted" x="290" y="186">1</text>

      <rect class="n" x="380" y="40" width="320" height="250" rx="6" />
      <text class="t-sm t-mono t-b" x="540" y="68">|a − b|² = 2 − 2 cos θ</text>
      <path class="l l-thin" d="M396 88 H684" />
      <text class="t-xs t-muted" x="430" y="106">θ</text>
      <text class="t-xs t-muted" x="540" y="106">cos θ</text>
      <text class="t-xs t-muted" x="645" y="106">|a − b|</text>
      <text class="t-sm t-mono" x="430" y="138">0°</text>
      <text class="t-sm t-mono" x="540" y="138">1</text>
      <text class="t-sm t-mono" x="645" y="138">0</text>
      <text class="t-sm t-mono" x="430" y="174">60°</text>
      <text class="t-sm t-mono" x="540" y="174">0,5</text>
      <text class="t-sm t-mono" x="645" y="174">1</text>
      <text class="t-sm t-mono" x="430" y="210">90°</text>
      <text class="t-sm t-mono" x="540" y="210">0</text>
      <text class="t-sm t-mono" x="645" y="210">≈ 1,41</text>
      <text class="t-sm t-mono" x="430" y="246">180°</text>
      <text class="t-sm t-mono" x="540" y="246">−1</text>
      <text class="t-sm t-mono" x="645" y="246">2</text>
      <text class="t-xs t-muted" x="540" y="276">açı büyüdükçe kiriş uzar</text>
    </svg>
  </DiagramFrame>
</template>
