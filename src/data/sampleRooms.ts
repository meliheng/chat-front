import { ChatRoom } from '../types';

export const sampleRooms: ChatRoom[] = [
    {
        id: '1',
        name: 'Genel Sohbet',
        lastMessage: 'Bugün hava çok güzel!',
        timestamp: '2 saat önce',
        unreadCount: 3,
        isOnline: true
    },
    {
        id: '2',
        name: 'İş Toplantıları',
        lastMessage: 'Toplantı 14:00\'de başlıyor',
        timestamp: '5 saat önce',
        unreadCount: 1,
        isOnline: true
    },
    {
        id: '3',
        name: 'Aile Grubu',
        lastMessage: 'Akşam yemeği için ne yapalım?',
        timestamp: 'Dün',
        unreadCount: 0,
        isOnline: false
    },
    {
        id: '4',
        name: 'Ahmet Yılmaz',
        lastMessage: 'Projeyi bitirdim, bakabilir misin?',
        timestamp: 'Dün',
        unreadCount: 2,
        isOnline: true
    },
    {
        id: '5',
        name: 'Spor ve Sağlık',
        lastMessage: 'Yarın parkta koşuyoruz',
        timestamp: '2 gün önce',
        unreadCount: 0,
        isOnline: false
    },
    {
        id: '6',
        name: 'Ayşe Demir',
        lastMessage: 'Teşekkür ederim! 😊',
        timestamp: '3 gün önce',
        unreadCount: 0,
        isOnline: true
    },
    {
        id: '7',
        name: 'Teknoloji Haberleri',
        lastMessage: 'Yeni iPhone modeli tanıtıldı',
        timestamp: '1 hafta önce',
        unreadCount: 5,
        isOnline: false
    },
    {
        id: '8',
        name: 'Mehmet Kaya',
        lastMessage: 'Toplantı iptal oldu',
        timestamp: '1 hafta önce',
        unreadCount: 0,
        isOnline: false
    },
];
