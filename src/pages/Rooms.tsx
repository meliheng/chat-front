import { useEffect } from 'react';
import RoomList from '../components/RoomList';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchRooms, addRoom, updateRoom, removeRoom } from '../store/rooms/roomsSlice';
import { ChatRoom } from '../types';
import './Rooms.css';

const Rooms = () => {
    const { isAuthenticated } = useAuth();
    const { socket, isConnected } = useSocket();
    const dispatch = useAppDispatch();
    const { rooms, isLoading, error } = useAppSelector((state) => state.rooms);

    // Fetch rooms when authenticated
    useEffect(() => {
        if (isAuthenticated) {
            dispatch(fetchRooms());
        }
    }, [isAuthenticated, dispatch]);

    // Listen to socket events
    useEffect(() => {
        if (!socket || !isConnected) return;

        // Listen for new room created
        const handleNewRoom = (room: ChatRoom) => {
            console.log('New room received:', room);
            dispatch(addRoom(room));
        };

        // Listen for room updates
        const handleRoomUpdate = (room: ChatRoom) => {
            console.log('Room updated:', room);
            dispatch(updateRoom(room));
        };

        // Listen for room deletion
        const handleRoomDeleted = (roomId: string) => {
            console.log('Room deleted:', roomId);
            dispatch(removeRoom(roomId));
        };

        // Register event listeners
        socket.on('newRoom', handleNewRoom);
        socket.on('room:updated', handleRoomUpdate);
        socket.on('room:deleted', handleRoomDeleted);

        // Cleanup on unmount
        return () => {
            socket.off('newRoom', handleNewRoom);
            socket.off('room:updated', handleRoomUpdate);
            socket.off('room:deleted', handleRoomDeleted);
        };
    }, [socket, isConnected, dispatch]);

    if (isLoading) {
        return (
            <div className="rooms-page">
                <div className="loading-state">
                    <p>Odalar yükleniyor...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="rooms-page">
                <div className="error-state">
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="rooms-page">
            <RoomList rooms={rooms} />
        </div>
    );
};

export default Rooms;
