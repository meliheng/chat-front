import { useState } from 'react';
import { ChatRoom } from '../types';
import RoomCard from './RoomCard';
import './RoomList.css';

interface RoomListProps {
    rooms: ChatRoom[];
}

const RoomList: React.FC<RoomListProps> = ({ rooms }) => {
    const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

    const handleRoomClick = (roomId: string) => {
        setSelectedRoom(roomId);
        console.log('Room clicked:', roomId);
    };

    return (
        <div className="room-list-container">
            <div className="room-list-header">
                <h1 className="header-title">Mesajlar</h1>
            </div>
            <div className="room-list">
                {rooms.length === 0 ? (
                    <div className="empty-state">
                        <p>Henüz mesaj yok</p>
                    </div>
                ) : (
                    rooms.map((room) => (
                        <RoomCard
                            key={room.id}
                            room={room}
                            onClick={handleRoomClick}
                        />
                    ))
                )}
            </div>
        </div>
    );
};

export default RoomList;
