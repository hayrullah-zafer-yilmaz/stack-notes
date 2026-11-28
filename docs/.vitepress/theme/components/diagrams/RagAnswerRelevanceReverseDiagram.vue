<template>
  <DiagramFrame caption="Ters soru yöntemi. Bir LLM, cevaba bakarak bu cevabın hangi soruya verilmiş olabileceğini birkaç kez yazar. Üretilen her soru ile asıl soru gömme vektörlerine çevrilir ve kosinüs benzerlikleri ortalanır. Cevap soruya odaklıysa üretilen sorular asıl soruya benzer. Üretilen bütün sorular cevabı çekimser bulursa puan 0 olur.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r13l-title r13l-desc">
      <title id="r13l-title">Cevap ilgisi: ters soru yöntemi</title>
      <desc id="r13l-desc">Solda cevap kutusu. Bir LLM bu cevaptan üç soru üretir. Üç üretilen soru ortada alt alta duruyor. Her biri sağdaki asıl soruyla kosinüs benzerliği üzerinden karşılaştırılıyor. Altta puanın üç benzerliğin ortalaması olduğu ve cevap çekimserse puanın sıfır olduğu yazıyor.</desc>
      <defs>
        <marker id="r13l-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="80" width="150" height="80" rx="8" />
      <text class="t-sm t-b" x="95" y="104">Cevap</text>
      <text class="t-xs t-muted" x="95" y="126">"14 gün içinde</text>
      <text class="t-xs t-muted" x="95" y="142">iade edebilirsiniz."</text>

      <path class="l" d="M170 120 H206" marker-end="url(#r13l-ah)" />

      <rect class="n-accent" x="210" y="90" width="90" height="60" rx="8" />
      <text class="t-sm t-b t-on-accent" x="255" y="112">LLM</text>
      <text class="t-xs t-on-accent" x="255" y="130">soru üret</text>

      <path class="l l-thin" d="M300 110 L336 58" marker-end="url(#r13l-ah)" />
      <path class="l l-thin" d="M300 120 H336" marker-end="url(#r13l-ah)" />
      <path class="l l-thin" d="M300 130 L336 182" marker-end="url(#r13l-ah)" />

      <rect class="n" x="340" y="38" width="200" height="40" rx="6" />
      <text class="t-xs" x="440" y="58">Kaç gün içinde iade ederim?</text>
      <rect class="n" x="340" y="100" width="200" height="40" rx="6" />
      <text class="t-xs" x="440" y="120">İade süresi kaç gün?</text>
      <rect class="n" x="340" y="162" width="200" height="40" rx="6" />
      <text class="t-xs" x="440" y="182">Ürün iadesi için kaç gün var?</text>

      <rect class="n-info" x="590" y="90" width="110" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="645" y="112">Asıl soru</text>
      <text class="t-xs t-on-info" x="645" y="130">kullanıcıdan</text>

      <path class="l-info l-dash" d="M540 58 L590 104" />
      <path class="l-info l-dash" d="M540 120 H590" />
      <path class="l-info l-dash" d="M540 182 L590 136" />
      <text class="t-xs t-info" x="574" y="70">cos</text>
      <text class="t-xs t-info" x="565" y="112">cos</text>
      <text class="t-xs t-info" x="574" y="174">cos</text>

      <text class="t-lg t-accent" x="360" y="242">cevap ilgisi = üç kosinüsün ortalaması</text>
      <text class="t-xs t-muted" x="360" y="268">üretilen bütün sorular cevabı çekimser bulursa puan 0</text>
    </svg>
  </DiagramFrame>
</template>
