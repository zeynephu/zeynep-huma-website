# Zeynep Hüma Dilipak - Kişisel Web Sitesi

Bu proje, LinkedIn profiline eklenebilecek modern ve profesyonel bir kişisel web sitesi içerir. Site, kullanıcının kişisel bilgilerini, eğitim geçmişini, ilgi alanlarını ve projelerini sergiler. Ayrıca, sağ alt köşede bir chatbot bulunur.

## Özellikler

- Modern, sade ve mobil uyumlu tasarım
- Ana sayfada kişisel bilgiler, kısa biyografi ve LinkedIn bağlantısı
- İlgi alanları ve projeler bölümleri
- Sağ alt köşede OpenAI API ile çalışan bir chatbot

## Kurulum

1. Dosyaları bilgisayarınıza indirin
2. `index.html` dosyasını bir web tarayıcısında açın

## Chatbot Kurulumu

Chatbot'un tam işlevselliği için bir OpenAI API anahtarı gereklidir. API anahtarı olmadan, chatbot basit yanıtlar verecektir.

### API Anahtarı Ekleme

1. [OpenAI](https://platform.openai.com/account/api-keys) adresinden bir API anahtarı edinin
2. Web sitesini açın ve tarayıcı konsolunu açın (F12 veya Sağ Tık > İncele)
3. Konsola şu komutu yazın: `OPENAI_API_KEY = "sizin-api-anahtarınız"`

## Özelleştirme

### Kişisel Bilgileri Değiştirme

1. `index.html` dosyasını bir metin editöründe açın
2. İsim, biyografi, LinkedIn bağlantısı gibi bilgileri kendi bilgilerinizle değiştirin

### Chatbot Bilgilerini Değiştirme

1. `script.js` dosyasını bir metin editöründe açın
2. `botInfo` nesnesindeki bilgileri kendi bilgilerinizle güncelleyin
3. OpenAI API isteğindeki sistem mesajını da güncelleyin

### Tasarımı Değiştirme

1. `styles.css` dosyasını bir metin editöründe açın
2. Renk şemaları, yazı tipleri ve diğer stil özelliklerini değiştirin

## Teknolojiler

- HTML5
- CSS3
- JavaScript
- Font Awesome (simgeler için)
- OpenAI API (chatbot için)

## Lisans

Bu proje MIT lisansı altında lisanslanmıştır.