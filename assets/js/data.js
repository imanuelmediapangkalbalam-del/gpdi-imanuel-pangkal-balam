/**
 * GEREJA KRISTEN - Data Layer
 * Manajemen data menggunakan localStorage dengan default data lengkap
 * DnoCodeX Church Management System
 */

const DB = {
  _prefix: 'gereja_',

  // === DEFAULT DATA ===
  defaults: {
    siteConfig: {
      churchName: 'GKRI Bethel',
      tagline: 'Mengasihi, Melayani, Memberkati',
      shortName: 'Bethel',
      logo: '',
      favicon: '',
      primaryColor: '#1a3a5c',
      secondaryColor: '#c9a84c',
      accentColor: '#e8c84a',
      fontFamily: 'Inter, sans-serif',
      language: 'id',
      address: 'Jl. Merdeka No. 123, Jakarta',
      phone: '(021) 1234-5678',
      email: 'info@gkribethel.org',
      socialMedia: {
        facebook: 'https://facebook.com/gkribethel',
        instagram: 'https://instagram.com/gkribethel',
        youtube: 'https://youtube.com/@gkribethel',
        whatsapp: 'https://wa.me/6281234567890'
      },
      maintenanceMode: false,
      theme: 'light',
      googleAnalyticsId: ''
    },

    hero: {
      title: 'Selamat Datang di GKRI Bethel',
      subtitle: 'Rumah Rohani Keluarga Kristen yang Mengasihi dan Melayani',
      description: 'Bersama kami bertumbuh dalam iman, pengharapan, dan kasih.',
      btnText: 'Jadwal Ibadah',
      btnLink: '#services',
      btn2Text: 'Tentang Kami',
      btn2Link: '#about',
      backgroundImage: '',
      overlayOpacity: 0.55
    },

    about: {
      title: 'Tentang GKRI Bethel',
      subtitle: 'Sejarah & Visi Kami',
      content: `GKRI Bethel adalah gereja yang berdiri sejak tahun 1985 dengan visi menjadi gereja yang relevan dan transformatif bagi generasi masa kini. Kami percaya bahwa gereja bukan hanya gedung, tetapi keluarga rohani di mana setiap orang dapat bertumbuh dalam kasih Kristus.\n\nVisi kami: Menjadi gereja yang mengasihi Tuhan, melayani sesama, dan memberkati bangsa.\n\nMisi kami:\n1. Memberitakan Injil kepada setiap jiwa\n2. Membina jemaat menjadi murid Kristus yang sejati\n3. Melayani kebutuhan sosial masyarakat\n4. Membangun generasi pemimpin rohani`,
      image: '',
      vision: 'Menjadi gereja yang relevan dan transformatif, mengasihi Tuhan, melayani sesama, dan memberkati bangsa.',
      mission: [
        'Memberitakan Injil kepada setiap jiwa',
        'Membina jemaat menjadi murid Kristus yang sejati',
        'Melayani kebutuhan sosial masyarakat',
        'Membangun generasi pemimpin rohani'
      ],
      staff: [
        { id: 1, name: 'Pdt. Andreas Wijaya', role: 'Gembala Sidang', photo: '', bio: 'Melayani sejak 1995, lulusan STT Jakarta.' },
        { id: 2, name: 'Pdt. Maria Kusuma', role: 'Wakil Gembala', photo: '', bio: 'Bertanggung jawab atas pembinaan jemaat dan pelayanan wanita.' },
        { id: 3, name: 'Ev. Yohanes Pratama', role: 'Penginjil', photo: '', bio: 'Melayani di bidang penginjilan dan pemuridan.' },
        { id: 4, name: 'Sdr. Daniel Hartono', role: 'Ketua Majelis', photo: '', bio: 'Memimpin majelis gereja dalam pengambilan keputusan.' }
      ]
    },

    services: {
      title: 'Jadwal Ibadah',
      subtitle: 'Mari Bergabung dalam Ibadah Kami',
      schedules: [
        { id: 1, day: 'Minggu', name: 'Ibadah Raya Pagi', time: '07:00 - 09:00', description: 'Ibadah utama dengan khotbah dan pujian' },
        { id: 2, day: 'Minggu', name: 'Ibadah Raya Sore', time: '17:00 - 19:00', description: 'Ibadah sore dengan suasana lebih santai' },
        { id: 3, day: 'Rabu', name: 'Ibadah Doa & Penggembalaan', time: '19:00 - 21:00', description: 'Doa bersama dan penggembalaan jemaat' },
        { id: 4, day: 'Jumat', name: 'Ibadah Pemuda', time: '19:00 - 21:00', description: 'Ibadah khusus kaum muda kreatif' },
        { id: 5, day: 'Sabtu', name: 'Sekolah Minggu', time: '08:00 - 10:00', description: 'Ibadah anak-anak dengan pengajaran Alkitab' }
      ]
    },

    events: {
      title: 'Acara & Kegiatan',
      subtitle: 'Ikut Serta dalam Setiap Momen Berkat',
      items: [
        { id: 1, title: 'Retreat Keluarga 2025', date: '2025-08-15', time: '07:00 - 17:00', location: 'Puncak, Bogor', description: 'Acara retreat keluarga dengan tema "Keluarga yang Berdoa". Berbagai kegiatan seru untuk seluruh anggota keluarga.', image: '', category: 'Keluarga', registrationLink: '#' },
        { id: 2, title: 'Seminar Keuangan Kristen', date: '2025-07-20', time: '09:00 - 15:00', location: 'Aula Gereja', description: 'Belajar mengelola keuangan berdasarkan prinsip Alkitab bersama pembicara tamu.', image: '', category: 'Seminar', registrationLink: '#' },
        { id: 3, title: 'Pelayanan Kesehatan Gratis', date: '2025-08-05', time: '08:00 - 14:00', location: 'Halaman Gereja', description: 'Pelayanan kesehatan gratis untuk masyarakat umum.', image: '', category: 'Sosial', registrationLink: '' },
        { id: 4, title: 'Konser Pujian Natal', date: '2025-12-20', time: '18:00 - 21:00', location: 'GKRI Bethel', description: 'Konser natal dengan paduan suara dan orkestra dari berbagai gereja.', image: '', category: 'Natal', registrationLink: '#' }
      ]
    },

    sermons: {
      title: 'Khotbah & Renungan',
      subtitle: 'Firman Tuhan untuk Kehidupan Anda',
      items: [
        { id: 1, title: 'Kasih yang Tak Berkesudahan', preacher: 'Pdt. Andreas Wijaya', date: '2025-06-29', bibleVerse: '1 Korintus 13:1-13', description: 'Khotbah tentang kasih Allah yang sempurna.', videoUrl: '', audioUrl: '', image: '' },
        { id: 2, title: 'Berjalan dalam Iman', preacher: 'Pdt. Maria Kusuma', date: '2025-06-22', bibleVerse: 'Ibrani 11:1-6', description: 'Bagaimana berjalan dalam iman di tengah tantangan hidup.', videoUrl: '', audioUrl: '', image: '' },
        { id: 3, title: 'Kekuatan Doa Syafaat', preacher: 'Ev. Yohanes Pratama', date: '2025-06-15', bibleVerse: 'Yakobus 5:13-18', description: 'Doa syafaat sebagai senjata rohani.', videoUrl: '', audioUrl: '', image: '' }
      ]
    },

    gallery: {
      title: 'Galeri Foto',
      subtitle: 'Potret Kebersamaan Keluarga Allah',
      categories: ['Semua', 'Ibadah', 'Acara', 'Pelayanan Sosial', 'Persekutuan'],
      items: [
        { id: 1, title: 'Ibadah Raya Minggu', category: 'Ibadah', image: '', description: 'Suasana ibadah raya minggu pagi' },
        { id: 2, title: 'Bakti Sosial', category: 'Pelayanan Sosial', image: '', description: 'Kegiatan bakti sosial di panti asuhan' },
        { id: 3, title: 'Persekutuan Pemuda', category: 'Persekutuan', image: '', description: 'Acara persekutuan pemuda bulanan' },
        { id: 4, title: 'Perayaan Paskah', category: 'Acara', image: '', description: 'Kebaktian paskah bersama' },
        { id: 5, title: 'Sekolah Minggu', category: 'Ibadah', image: '', description: 'Anak-anak sekolah minggu sedang bernyanyi' },
        { id: 6, title: 'Retreat Keluarga', category: 'Acara', image: '', description: 'Retreat keluarga gereja di puncak' }
      ]
    },

    blog: {
      title: 'Artikel & Renungan',
      subtitle: 'Bacaan Rohani untuk Pertumbuhan Iman',
      items: [
        {
          id: 1, title: '5 Cara Memulai Hari dengan Doa', author: 'Pdt. Andreas Wijaya', date: '2025-06-28', category: 'Renungan',
          excerpt: 'Memulai hari dengan doa adalah kebiasaan yang mengubah hidup.',
          content: 'Doa adalah nafas kehidupan orang percaya. Memulai hari dengan doa bukan hanya tradisi, tetapi kebutuhan rohani yang mendasar.\n\n1. Bangun 15 Menit Lebih Awal - Berikan waktu khusus untuk berbicara dengan Tuhan.\n2. Baca Satu Ayat Alkitab - Renungkan firman Tuhan sebagai fondasi doa.\n3. Bersyukur Terlebih Dahulu - Mulailah doa dengan ucapan syukur.\n4. Doakan Orang Lain - Doakan keluarga, sahabat, dan pemimpin.\n5. Minta Tuntunan - Serahkan rencana hari Anda kepada Tuhan.\n\nIngatlah bahwa doa adalah hubungan pribadi dengan Allah Bapa.',
          image: '', tags: ['doa', 'renungan', 'rohani']
        },
        {
          id: 2, title: 'Mengenal Karunia Rohani', author: 'Pdt. Maria Kusuma', date: '2025-06-25', category: 'Pengajaran',
          excerpt: 'Setiap orang percaya memiliki karunia rohani yang unik.',
          content: 'Karunia Rohani adalah anugerah khusus yang diberikan Roh Kudus kepada setiap orang percaya untuk melayani tubuh Kristus.\n\n1 Korintus 12 mengajarkan bahwa ada berbagai macam karunia, tetapi satu Roh yang sama.\n\nMacam-macam Karunia Rohani:\n- Karunia berkata-kata dengan hikmat\n- Karunia berkata-kata dengan pengetahuan\n- Karunia iman\n- Karunia penyembuhan\n- Karunia mengadakan mujizat\n- Karunia bernubuat\n- Karunia membedakan roh\n\nTemukan karunia Anda dan gunakanlah untuk melayani sesama.',
          image: '', tags: ['karunia rohani', 'pengajaran', 'alkitab']
        },
        {
          id: 3, title: 'Keluarga Kristen di Era Digital', author: 'Ev. Yohanes Pratama', date: '2025-06-20', category: 'Keluarga',
          excerpt: 'Tantangan dan peluang bagi keluarga Kristen di era digital.',
          content: 'Era digital membawa tantangan sekaligus peluang bagi keluarga Kristen.\n\nTips Keluarga Kristen di Era Digital:\n\n1. Tetapkan Batasan Waktu Layar\n2. Keluarga Berdoa Bersama\n3. Konten Positif\n4. Komunikasi Terbuka\n5. Teladan Orang Tua\n\nTeknologi adalah alat, bukan tujuan. Keluarga Kristen harus bijak menggunakannya.',
          image: '', tags: ['keluarga', 'digital', 'parenting']
        }
      ]
    },

    contact: {
      title: 'Hubungi Kami',
      subtitle: 'Kami Senang Mendengar dari Anda',
      address: 'Jl. Merdeka No. 123, Jakarta Pusat 10110',
      phone: '(021) 1234-5678',
      whatsapp: '6281234567890',
      email: 'info@gkribethel.org',
      mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.3!2d106.8!3d-6.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMDAuMCJTIDEwNsKwNDgnMDAuMCJF!5e0!3m2!1sen!2sid!4v1',
      operatingHours: [
        { day: 'Senin - Jumat', hours: '09:00 - 17:00' },
        { day: 'Sabtu', hours: '08:00 - 18:00' },
        { day: 'Minggu', hours: '06:00 - 20:00' }
      ]
    },

    admin: {
      username: 'admin',
      password: 'admin123',
      email: 'admin@gkribethel.org',
      isLoggedIn: false
    },

    contactMessages: [],

    statistics: {
      members: 1250,
      weeklyAttendance: 450,
      ministries: 12,
      yearsActive: 40
    }
  },

  // === INITIALIZATION ===
  init() {
    for (const [key, value] of Object.entries(this.defaults)) {
      if (!localStorage.getItem(this._prefix + key)) {
        this.set(key, value);
      }
    }
    console.log('✅ Database initialized');
  },

  // === GENERIC CRUD ===
  get(collection) {
    try {
      const data = localStorage.getItem(this._prefix + collection);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Error reading', collection, e);
      return null;
    }
  },

  set(collection, data) {
    try {
      localStorage.setItem(this._prefix + collection, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error('Error saving', collection, e);
      return false;
    }
  },

  getSiteConfig() { return this.get('siteConfig'); },
  setSiteConfig(data) { return this.set('siteConfig', data); },
  getHero() { return this.get('hero'); },
  setHero(data) { return this.set('hero', data); },
  getAbout() { return this.get('about'); },
  setAbout(data) { return this.set('about', data); },
  getServices() { return this.get('services'); },
  setServices(data) { return this.set('services', data); },
  getEvents() { return this.get('events'); },
  setEvents(data) { return this.set('events', data); },
  getSermons() { return this.get('sermons'); },
  setSermons(data) { return this.set('sermons', data); },
  getGallery() { return this.get('gallery'); },
  setGallery(data) { return this.set('gallery', data); },
  getBlog() { return this.get('blog'); },
  setBlog(data) { return this.set('blog', data); },
  getContact() { return this.get('contact'); },
  setContact(data) { return this.set('contact', data); },
  getAdmin() { return this.get('admin'); },
  setAdmin(data) { return this.set('admin', data); },
  getStatistics() { return this.get('statistics'); },
  setStatistics(data) { return this.set('statistics', data); },
  getContactMessages() { return this.get('contactMessages'); },
  setContactMessages(data) { return this.set('contactMessages', data); },

  // === ITEM CRUD (collections with items array) ===
  addItem(collection, item) {
    const data = this.get(collection);
    if (!data || !data.items) return false;
    item.id = Date.now();
    data.items.push(item);
    return this.set(collection, data);
  },

  updateItem(collection, itemId, updates) {
    const data = this.get(collection);
    if (!data || !data.items) return false;
    const idx = data.items.findIndex(i => i.id === itemId);
    if (idx === -1) return false;
    data.items[idx] = { ...data.items[idx], ...updates };
    return this.set(collection, data);
  },

  deleteItem(collection, itemId) {
    const data = this.get(collection);
    if (!data || !data.items) return false;
    data.items = data.items.filter(i => i.id !== itemId);
    return this.set(collection, data);
  },

  getItem(collection, itemId) {
    const data = this.get(collection);
    if (!data || !data.items) return null;
    return data.items.find(i => i.id === itemId) || null;
  },

  // === SUB-ARRAY CRUD (for arrays at custom paths like schedules, staff) ===
  addToArray(collection, path, item) {
    const data = this.get(collection);
    if (!data) return false;
    item.id = Date.now();
    if (!data[path]) data[path] = [];
    data[path].push(item);
    return this.set(collection, data);
  },

  updateInArray(collection, path, id, updates) {
    const data = this.get(collection);
    if (!data || !data[path]) return false;
    const idx = data[path].findIndex(i => i.id === id);
    if (idx === -1) return false;
    data[path][idx] = { ...data[path][idx], ...updates };
    return this.set(collection, data);
  },

  removeFromArray(collection, path, id) {
    const data = this.get(collection);
    if (!data || !data[path]) return false;
    data[path] = data[path].filter(i => i.id !== id);
    return this.set(collection, data);
  },

  // === AUTH ===
  login(username, password) {
    const admin = this.getAdmin();
    if (admin.username === username && admin.password === password) {
      admin.isLoggedIn = true;
      admin.lastLogin = new Date().toISOString();
      this.setAdmin(admin);
      return { success: true, message: 'Login berhasil' };
    }
    return { success: false, message: 'Username atau password salah' };
  },

  logout() {
    const admin = this.getAdmin();
    admin.isLoggedIn = false;
    this.setAdmin(admin);
  },

  checkAuth() {
    const admin = this.getAdmin();
    return admin && admin.isLoggedIn === true;
  },

  // === CONTACT MESSAGES ===
  addMessage(msg) {
    const msgs = this.getContactMessages();
    msg.id = Date.now();
    msg.date = new Date().toISOString();
    msg.read = false;
    msgs.push(msg);
    return this.setContactMessages(msgs);
  },

  // === EXPORT / IMPORT ===
  exportAll() {
    const data = {};
    for (const key of Object.keys(this.defaults)) {
      data[key] = this.get(key);
    }
    data.contactMessages = this.getContactMessages();
    data._exportedAt = new Date().toISOString();
    return data;
  },

  importAll(data) {
    if (!data || typeof data !== 'object') return false;
    for (const [key, value] of Object.entries(data)) {
      if (key.startsWith('_')) continue;
      if (key in this.defaults || key === 'contactMessages') {
        this.set(key, value);
      }
    }
    return true;
  },

  // === RESET ===
  resetAll() {
    for (const key of Object.keys(this.defaults)) {
      this.set(key, this.defaults[key]);
    }
    this.set('contactMessages', []);
    return true;
  },

  // === IMAGE STORAGE ===
  saveImage(collection, field, base64Data) {
    const data = this.get(collection);
    if (!data) return false;
    data[field] = base64Data;
    return this.set(collection, data);
  },

  saveItemImage(collection, itemId, field, base64Data) {
    const data = this.get(collection);
    if (!data || !data.items) return false;
    const idx = data.items.findIndex(i => i.id === itemId);
    if (idx === -1) return false;
    data.items[idx][field] = base64Data;
    return this.set(collection, data);
  }
};

DB.init();
