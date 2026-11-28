<template>
  <DiagramFrame caption="Aynı isteğin iki yazılışı. Buyurgan kod sonuca giden her adımı sırasıyla söyler: hangi liste oluşturulacak, öğeler hangi sırayla dolaşılacak, ne zaman ekleme yapılacak. Bildirimsel kod yalnızca istenen sonucun özelliklerini tarif eder; adımları dil ya da altındaki motor seçer. İkisi de aynı sonucu verir.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="opa7-title opa7-desc">
      <title id="opa7-title">Buyurgan nasıl ile bildirimsel ne karşılaştırması</title>
      <desc id="opa7-desc">Solda buyurgan: nasıl başlıklı kutuda altı numaralı adım var: boş bir liste oluştur, öğrencileri tek tek dolaş, puanı 50 veya üstüyse listeye ekle, listeyi puana göre büyükten küçüğe sırala, sıralı listeden adları yeni listeye kopyala, sonucu yazdır. Sağda bildirimsel: ne başlıklı kutuda istek tek cümleyle ve dört satırlık bir LINQ sorgusuyla yazılmış. İki kutudan da oklar alttaki ortak sonuca iner: Ayşe, Zeynep, Mehmet.</desc>
      <defs>
        <marker id="opa7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="16" width="330" height="214" rx="6" />
      <text class="t-b t-on-info" x="185" y="40">Buyurgan: nasıl</text>
      <text class="t-xs t-start t-on-info" x="40" y="72">1. Boş bir liste oluştur.</text>
      <text class="t-xs t-start t-on-info" x="40" y="96">2. Öğrencileri tek tek dolaş.</text>
      <text class="t-xs t-start t-on-info" x="40" y="120">3. Puanı 50 veya üstüyse listeye ekle.</text>
      <text class="t-xs t-start t-on-info" x="40" y="144">4. Listeyi puana göre büyükten küçüğe sırala.</text>
      <text class="t-xs t-start t-on-info" x="40" y="168">5. Sıralı listedeki adları yeni listeye kopyala.</text>
      <text class="t-xs t-start t-on-info" x="40" y="192">6. Sonucu yazdır.</text>

      <rect class="n-tip" x="370" y="16" width="330" height="214" rx="6" />
      <text class="t-b t-on-tip" x="535" y="40">Bildirimsel: ne</text>
      <text class="t-xs t-on-tip" x="535" y="72">“Puanı 50 ve üstü olanların adlarını,</text>
      <text class="t-xs t-on-tip" x="535" y="90">puana göre azalan sırada istiyorum.”</text>
      <text class="t-xs t-mono t-start t-on-tip" x="400" y="128">from o in ogrenciler</text>
      <text class="t-xs t-mono t-start t-on-tip" x="400" y="148">where o.Puan &gt;= 50</text>
      <text class="t-xs t-mono t-start t-on-tip" x="400" y="168">orderby o.Puan descending</text>
      <text class="t-xs t-mono t-start t-on-tip" x="400" y="188">select o.Ad</text>

      <path class="l" d="M185 230 V284 H226" marker-end="url(#opa7-ah)" />
      <path class="l" d="M535 230 V284 H494" marker-end="url(#opa7-ah)" />

      <rect class="n-strong" x="230" y="258" width="260" height="52" rx="6" />
      <text class="t-xs t-muted" x="360" y="274">aynı sonuç</text>
      <text class="t-sm t-mono" x="360" y="294">Ayşe, Zeynep, Mehmet</text>
    </svg>
  </DiagramFrame>
</template>
