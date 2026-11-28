<template>
  <DiagramFrame caption="Bağlam penceresi, bir istekte modelin görebildiği token'ların tamamıdır: sistem talimatı, sohbet geçmişi, eklenen belgeler, yeni soru ve modelin yazacağı cevap aynı bütçeyi paylaşır. Sığmayan en eski mesajlar uygulama tarafından çıkarılır ya da özetlenir. Kutuların genişlikleri ölçekli değildir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="lmc11-title lmc11-desc">
      <title id="lmc11-title">Bağlam penceresinin paylaşımı</title>
      <desc id="lmc11-desc">Sağda bağlam penceresini temsil eden uzun bir çubuk; sistem, geçmiş mesajlar, belge, yeni soru ve çıktı payı bölümlerinden oluşur. Altındaki parantezler ilk dört bölümü girdi, sonuncusunu çıktı olarak işaretler. Solda pencereye sığmayan iki eski mesaj soluk ve kesikli çizilmiştir.</desc>
      <defs>
        <marker id="lmc11-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="450" y="30">bağlam penceresi: en fazla N token (örneğin 8.192)</text>
      <path class="l l-thin" d="M200 46 V40 H700 V46" />

      <rect class="n-accent" x="200" y="56" width="72" height="54" rx="4" />
      <text class="t-sm t-b t-on-accent" x="236" y="83">Sistem</text>
      <rect class="n-info" x="272" y="56" width="150" height="54" rx="4" />
      <text class="t-sm t-b t-on-info" x="347" y="76">Geçmiş mesajlar</text>
      <text class="t-xs t-on-info" x="347" y="94">son birkaç tur</text>
      <rect class="n-info" x="422" y="56" width="98" height="54" rx="4" />
      <text class="t-sm t-b t-on-info" x="471" y="76">Belge</text>
      <text class="t-xs t-on-info" x="471" y="94">eklenen metin</text>
      <rect class="n-accent" x="520" y="56" width="90" height="54" rx="4" />
      <text class="t-sm t-b t-on-accent" x="565" y="83">Yeni soru</text>
      <rect class="n-tip" x="610" y="56" width="90" height="54" rx="4" />
      <text class="t-sm t-b t-on-tip" x="655" y="76">Çıktı payı</text>
      <text class="t-xs t-on-tip" x="655" y="94">cevap buraya</text>

      <path class="l l-thin" d="M200 120 V128 H608 V120" />
      <text class="t-xs t-muted" x="404" y="142">girdi (prompt): modelin okuduğu kısım</text>
      <path class="l l-thin" d="M612 120 V128 H700 V120" />
      <text class="t-xs t-muted" x="656" y="142">çıktı</text>

      <rect class="n-ghost" x="20" y="56" width="70" height="54" rx="4" />
      <text class="t-sm t-muted" x="55" y="83">Soru 1</text>
      <rect class="n-ghost" x="98" y="56" width="78" height="54" rx="4" />
      <text class="t-sm t-muted" x="137" y="83">Cevap 1</text>
      <path class="l-danger l-dash" d="M190 132 Q120 160 60 120" marker-end="url(#lmc11-ah-danger)" />
      <text class="t-xs t-danger" x="98" y="176">sığmayan en eski</text>
      <text class="t-xs t-danger" x="98" y="190">mesajlar düşer</text>

      <rect class="n-plain" x="200" y="200" width="500" height="36" rx="6" />
      <text class="t-sm t-b" x="450" y="218">girdi token'ları + çıktı token'ları ≤ bağlam uzunluğu</text>
    </svg>
  </DiagramFrame>
</template>
