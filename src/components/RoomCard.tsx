import { ChatRoom } from '../types';
import './RoomCard.css';

interface RoomCardProps {
    room: ChatRoom;
    onClick: (roomId: string) => void;
}

const RoomCard: React.FC<RoomCardProps> = ({ room, onClick }) => {
    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map((word) => word[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <div className="room-card" onClick={() => onClick(room.id)}>
            <div className="room-avatar">
                {room.avatar ? (
                    <img src={room.avatar} alt={room.name} />
                ) : (
                    <span className="avatar-initials">{getInitials(room.name)}</span>
                )}
                {room.isOnline && <span className="online-indicator"></span>}
            </div>
            <div className="room-info">
                <div className="room-header">
                    <h3 className="room-name">{room.name}</h3>
                    <span className="room-timestamp">{room.timestamp}</span>
                </div>
                <div className="room-footer">
                    <p className="room-message">{room.lastMessage}</p>
                    {room.unreadCount > 0 && (
                        <span className="unread-badge">{room.unreadCount}</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RoomCard;
