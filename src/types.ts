export interface ChatRoom {
    id: string;
    name: string;
    lastMessage: string;
    timestamp: string;
    unreadCount: number;
    avatar?: string;
    isOnline?: boolean;
}

export interface Message {
    id: string;
    roomId: string;
    sender: string;
    content: string;
    timestamp: string;
}

export type Gender = 'erkek' | 'kadın' | 'belirtmek_istemiyorum';

export interface LoginFormData {
    username: string;
    password: string;
}

export interface RegisterFormData {
    email: string;
    username: string;
    password: string;
    gender: Gender;
}

export interface User {
    id: string;
    email: string;
    username: string;
    gender: Gender;
}
