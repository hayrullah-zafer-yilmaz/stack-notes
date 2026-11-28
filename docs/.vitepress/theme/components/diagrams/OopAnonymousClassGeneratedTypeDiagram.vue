<template>
  <DiagramFrame caption="Bir anonim tür ifadesinden derleyicinin ürettiği sınıf, kabaca. Sınıf internal ve sealed'dır, özellikleri yalnızca get içerir, Equals ve GetHashCode değerlere göre çalışır, ToString özellikleri yazar; == operatörü tanımlanmadığı için kimlik karşılaştırılır. Aynı adlarda, aynı sırada ve aynı türlerde özellikleri olan başka bir anonim nesne aynı sınıfı kullanır; sıra değişirse yeni bir sınıf üretilir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c316a-title c316a-desc">
      <title id="c316a-title">Anonim türden derleyicinin ürettiği sınıf</title>
      <desc id="c316a-desc">Solda new ile yazılmış bir anonim nesne ifadesi var. Bir ok, sağdaki internal sealed class &lt;&gt;f__AnonymousType0 kutusuna gidiyor. Kutuda Ad ve Yas özellikleri, değerlere göre Equals ve GetHashCode, ToString çıktısı ve == operatörünün tanımlı olmadığı yazıyor. Altta iki kutu: aynı adlar ve sırayla yazılan ifade aynı sınıfı, sırası farklı ifade yeni bir sınıfı kullanıyor.</desc>
      <defs>
        <marker id="c316a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="135" y="24">Sizin yazdığınız</text>
      <rect class="n-strong" x="20" y="40" width="230" height="64" rx="6" />
      <text class="t-xs t-mono t-start" x="36" y="62">var ogrenci = new {</text>
      <text class="t-xs t-mono t-start" x="36" y="84">  Ad = "Ayşe", Yas = 21 };</text>

      <path class="l-accent" d="M250 72 H326" marker-end="url(#c316a-ah)" />
      <text class="t-xs t-accent" x="288" y="60">derleyici</text>

      <text class="t-sm t-b" x="515" y="24">Derleyicinin ürettiği (kabaca)</text>
      <rect class="n-accent" x="330" y="40" width="370" height="172" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="515" y="60">internal sealed class &lt;&gt;f__AnonymousType0`2</text>
      <path class="l l-thin" d="M346 74 H684" />
      <text class="t-xs t-mono t-on-accent t-start" x="350" y="92">public string Ad { get; }</text>
      <text class="t-xs t-mono t-on-accent t-start" x="350" y="112">public int Yas { get; }</text>
      <text class="t-xs t-on-accent t-start" x="350" y="136">Equals, GetHashCode: değerlere göre</text>
      <text class="t-xs t-on-accent t-start" x="350" y="156">ToString: { Ad = Ayşe, Yas = 21 }</text>
      <text class="t-xs t-on-accent t-start" x="350" y="176">== tanımlı değil: kimliği karşılaştırır</text>
      <text class="t-xs t-on-accent t-start" x="350" y="196">metot, olay ve operatör eklenemez</text>

      <text class="t-xs t-b t-start" x="20" y="256">Başka bir new { ... }:</text>
      <rect class="n-tip" x="180" y="232" width="250" height="48" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="305" y="248">new { Ad = "Can", Yas = 19 }</text>
      <text class="t-xs t-on-tip" x="305" y="266">aynı ad, sıra ve tür: aynı sınıf</text>
      <rect class="n-warn" x="450" y="232" width="250" height="48" rx="6" />
      <text class="t-xs t-mono t-on-warn" x="575" y="248">new { Yas = 19, Ad = "Can" }</text>
      <text class="t-xs t-on-warn" x="575" y="266">sıra farklı: yeni bir sınıf</text>
    </svg>
  </DiagramFrame>
</template>
