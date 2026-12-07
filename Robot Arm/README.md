# 6 Eksenli Robot Kol Simülasyonu

Bu proje, 6 serbestlik dereceli (6-DOF) bir robot kolun ileri ve iteratif ters kinematik hesaplamalarını yapan ve hareketini 3B ortamda görselleştiren basit bir Python simülasyonudur.

## Özellikler

* **Denavit-Hartenberg (DH) Modellemesi:** Robotun uzuv uzunlukları ve eksen açıları standart DH parametreleriyle tanımlanmıştır.
* **İleri Kinematik (`fk`):** Eklem açılarına göre uç işlevcinin (end-effector) 3B uzaydaki konumunu hesaplar.
* **İteratif Ters Kinematik:** Sayısal Jakobiyen matrisi ve Sönümlü En Küçük Kareler (Damped Least Squares) yöntemi kullanarak hedef `(x, y, z)` noktasına adım adım hareket sağlar.
* **Eklem Sınır Koruması:** Her eklemin fiziksel açı limitleri içinde kalmasını sağlar.
* **3B Animasyon:** `Matplotlib` kullanarak robot kolun hedefe gidiş yörüngesini canlı olarak çizer.

## Gereksinimler

Projeyi çalıştırmak için sisteminizde **Python 3** ve aşağıdaki kütüphanelerin kurulu olması gerekir:

* `numpy`
* `matplotlib`

## Kurulum

1. Proje dosyasını (`robot_sim_2.py`) bilgisayarınıza indirin.
2. Terminali (veya PowerShell'i) açarak gerekli kütüphaneleri yükleyin:

```bash
pip install numpy matplotlib
```
*(Windows'ta `pip` çalışmazsa `py -m pip install numpy matplotlib` komutunu kullanabilirsiniz.)*

## Kullanım

Kodun bulunduğu klasörde terminali açın ve aşağıdaki komutu çalıştırın:

```bash
python robot_sim_2.py
```
*(Windows'ta alternatif olarak `py robot_sim_2.py` kullanabilirsiniz.)*

Komut çalıştırıldığında bir 3B grafik penceresi açılacak ve robot kolun başlangıç duruşundan (`Q_HOME`) hedef koordinata `(0.3, 0.0, 0.2)` doğru hareketi animasyon olarak oynatılacaktır.

## Özelleştirme

`robot_sim_2.py` dosyası içerisindeki şu değişkenleri düzenleyerek farklı senaryolar test edebilirsiniz:

* **`DH_PARAMS`:** Robot kolun uzuv boyutlarını ve eksen açılarını değiştirmek için kullanılır.
* **`JOINT_LIMITS`:** Eklemlerin maksimum ve minimum dönüş açılarını (radyan cinsinden) sınırlar.
* **`main()` fonksiyonu:** `arm.goto_cartesian(x, y, z, ...)` satırındaki hedef koordinatları ve adım sayısını (`steps`) değiştirerek kolu farklı noktalara yönlendirebilirsiniz.
