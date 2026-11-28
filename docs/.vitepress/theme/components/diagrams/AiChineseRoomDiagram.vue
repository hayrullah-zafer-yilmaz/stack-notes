<template>
  <DiagramFrame caption="Searle'ün 1980'de ortaya attığı Çince oda düşünce deneyi. Odadaki kişi Çince bilmez; yalnızca Türkçe yazılmış bir kural kitabına bakarak sembolleri şekillerine göre eşleştirir. Dışarıya çıkan cevaplar kusursuz olsa da içerideki kişi tek bir sözcüğün anlamını bilmez.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="yza12-title yza12-desc">
      <title id="yza12-title">Çince oda düşünce deneyi</title>
      <desc id="yza12-desc">Solda dışarıdaki kişi Çince bir soru yazar ve kağıdı odaya iter. Odanın içinde Çince bilmeyen bir kişi, Türkçe bir kural kitabı ve sembol kutuları vardır; kişi sembolleri şekillerine göre eşleştirir. Sağda odadan çıkan doğru ve akıcı Çince cevap. Altta soru: kural kitabını izleyen kişi Çinceyi anlıyor mu?</desc>
      <defs>
        <marker id="yza12-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="100" width="150" height="90" rx="8" />
      <text class="t-b" x="95" y="130">Dışarıdaki kişi</text>
      <text class="t-sm t-muted" x="95" y="154">Çince soru yazar</text>

      <path class="l" d="M170 145 H226" marker-end="url(#yza12-ah)" />
      <text class="t-sm" x="198" y="128">你好吗？</text>

      <rect class="n-strong" x="230" y="30" width="300" height="230" rx="10" />
      <text class="t-sm t-b" x="380" y="52">Oda</text>

      <rect class="n-plain" x="250" y="76" width="130" height="80" rx="6" />
      <text class="t-sm t-b" x="315" y="106">Çince bilmeyen</text>
      <text class="t-sm t-b" x="315" y="124">kişi</text>

      <rect class="n-info" x="400" y="76" width="110" height="80" rx="6" />
      <text class="t-sm t-b t-on-info" x="455" y="106">Kural kitabı</text>
      <text class="t-xs t-on-info" x="455" y="126">(Türkçe)</text>
      <path class="l" d="M380 116 H396" marker-start="url(#yza12-ah)" marker-end="url(#yza12-ah)" />

      <rect class="n-plain" x="250" y="176" width="260" height="64" rx="6" />
      <text class="t-sm t-b" x="380" y="200">Sembol kutuları</text>
      <text class="t-xs t-muted" x="380" y="220">şekle göre bulunur ve eşleştirilir</text>

      <path class="l" d="M530 145 H566" marker-end="url(#yza12-ah)" />

      <rect class="n-tip" x="570" y="100" width="140" height="90" rx="8" />
      <text class="t-sm t-b t-on-tip" x="640" y="124">Çıkan cevap</text>
      <text class="t-sm t-on-tip" x="640" y="148">我很好，谢谢。</text>
      <text class="t-xs t-on-tip" x="640" y="170">doğru ve akıcı</text>

      <text class="t-sm" x="360" y="284">Searle'ün sorusu: kural kitabını izleyen kişi Çinceyi anlıyor mu?</text>
    </svg>
  </DiagramFrame>
</template>
