<template>
  <DiagramFrame caption="Yapay zekanın üç büyük yaklaşımı aynı soruya farklı cevap verir: bilgi nerede durur ve nereden gelir? Sembolik yaklaşım bilgiyi elle yazılmış kurallarda, istatistiksel yaklaşım veriden sayılan olasılıklarda, bağlantıcı yaklaşım ise eğitimle ayarlanan bağlantı ağırlıklarında tutar. Bugünkü sistemlerin çoğu bunları birlikte kullanır.">
    <svg viewBox="0 0 720 380" role="img" aria-labelledby="yzb2-title yzb2-desc">
      <title id="yzb2-title">Sembolik, istatistiksel ve bağlantıcı yapay zekanın karşılaştırması</title>
      <desc id="yzb2-desc">Üç sütunlu bir tablo. Satırlar: bilgi nerede, nereden gelir, güçlü yanı, zayıf yanı ve örnek. Sembolik: okunabilir kurallar, uzmandan elle yazılır, açıklanabilir, kırılgan, MYCIN ve XCON. İstatistiksel: olasılıklar, veriden sayılır, belirsizliği ölçer, doğru modeli kurmak zor, Naive Bayes ve Bayes ağları. Bağlantıcı: bağlantı ağırlıkları, eğitimle öğrenilir, ham veride örüntü bulur, kara kutu ve çok veri ister, AlexNet ve büyük dil modelleri.</desc>

      <rect class="n-accent" x="180" y="20" width="170" height="50" rx="6" />
      <text class="t-b t-on-accent" x="265" y="38">Sembolik</text>
      <text class="t-xs t-on-accent" x="265" y="56">semboller + kurallar</text>

      <rect class="n-info" x="360" y="20" width="170" height="50" rx="6" />
      <text class="t-b t-on-info" x="445" y="38">İstatistiksel</text>
      <text class="t-xs t-on-info" x="445" y="56">olasılık + veri</text>

      <rect class="n-tip" x="540" y="20" width="170" height="50" rx="6" />
      <text class="t-b t-on-tip" x="625" y="38">Bağlantıcı</text>
      <text class="t-xs t-on-tip" x="625" y="56">sinir ağları</text>

      <rect class="n-strong" x="20" y="80" width="150" height="52" rx="6" />
      <text class="t-sm t-b" x="95" y="106">Bilgi nerede?</text>
      <rect class="n" x="180" y="80" width="170" height="52" rx="6" />
      <text class="t-sm" x="265" y="97">Okunabilir kurallar</text>
      <text class="t-sm" x="265" y="115">ve olgularda</text>
      <rect class="n" x="360" y="80" width="170" height="52" rx="6" />
      <text class="t-sm" x="445" y="97">Olasılıklarda ve</text>
      <text class="t-sm" x="445" y="115">sayımlarda</text>
      <rect class="n" x="540" y="80" width="170" height="52" rx="6" />
      <text class="t-sm" x="625" y="97">Bağlantı</text>
      <text class="t-sm" x="625" y="115">ağırlıklarında</text>

      <rect class="n-strong" x="20" y="138" width="150" height="52" rx="6" />
      <text class="t-sm t-b" x="95" y="164">Nereden gelir?</text>
      <rect class="n" x="180" y="138" width="170" height="52" rx="6" />
      <text class="t-sm" x="265" y="155">Uzmandan alınır,</text>
      <text class="t-sm" x="265" y="173">elle yazılır</text>
      <rect class="n" x="360" y="138" width="170" height="52" rx="6" />
      <text class="t-sm" x="445" y="155">Veriden sayılır,</text>
      <text class="t-sm" x="445" y="173">tahmin edilir</text>
      <rect class="n" x="540" y="138" width="170" height="52" rx="6" />
      <text class="t-sm" x="625" y="155">Veriden, eğitimle</text>
      <text class="t-sm" x="625" y="173">öğrenilir</text>

      <rect class="n-strong" x="20" y="196" width="150" height="52" rx="6" />
      <text class="t-sm t-b" x="95" y="222">Güçlü yanı</text>
      <rect class="n" x="180" y="196" width="170" height="52" rx="6" />
      <text class="t-sm" x="265" y="213">Açıklanabilir,</text>
      <text class="t-sm" x="265" y="231">adım adım izlenir</text>
      <rect class="n" x="360" y="196" width="170" height="52" rx="6" />
      <text class="t-sm" x="445" y="213">Belirsizliği</text>
      <text class="t-sm" x="445" y="231">sayıyla ölçer</text>
      <rect class="n" x="540" y="196" width="170" height="52" rx="6" />
      <text class="t-sm" x="625" y="213">Ham veride</text>
      <text class="t-sm" x="625" y="231">örüntü bulur</text>

      <rect class="n-strong" x="20" y="254" width="150" height="52" rx="6" />
      <text class="t-sm t-b" x="95" y="280">Zayıf yanı</text>
      <rect class="n" x="180" y="254" width="170" height="52" rx="6" />
      <text class="t-sm" x="265" y="271">Kırılgan, bakımı</text>
      <text class="t-sm" x="265" y="289">elle yapılır</text>
      <rect class="n" x="360" y="254" width="170" height="52" rx="6" />
      <text class="t-sm" x="445" y="271">Doğru modeli</text>
      <text class="t-sm" x="445" y="289">kurmak zor</text>
      <rect class="n" x="540" y="254" width="170" height="52" rx="6" />
      <text class="t-sm" x="625" y="271">Kara kutu, çok</text>
      <text class="t-sm" x="625" y="289">veri ister</text>

      <rect class="n-strong" x="20" y="312" width="150" height="52" rx="6" />
      <text class="t-sm t-b" x="95" y="338">Örnek</text>
      <rect class="n" x="180" y="312" width="170" height="52" rx="6" />
      <text class="t-sm" x="265" y="329">MYCIN, XCON,</text>
      <text class="t-sm" x="265" y="347">Prolog</text>
      <rect class="n" x="360" y="312" width="170" height="52" rx="6" />
      <text class="t-sm" x="445" y="329">Naive Bayes,</text>
      <text class="t-sm" x="445" y="347">Bayes ağları</text>
      <rect class="n" x="540" y="312" width="170" height="52" rx="6" />
      <text class="t-sm" x="625" y="329">AlexNet, büyük</text>
      <text class="t-sm" x="625" y="347">dil modelleri</text>
    </svg>
  </DiagramFrame>
</template>
