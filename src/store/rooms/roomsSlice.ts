import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { API_ENDPOINTS, getAuthHeaders } from '../../config/api';
import { ChatRoom } from '../../types';

interface RoomsState {
    rooms: ChatRoom[];
    isLoading: boolean;
    error: string | null;
}

const initialState: RoomsState = {
    rooms: [],
    isLoading: false,
    error: null,
};

// Fetch rooms async thunk
export const fetchRooms = createAsyncThunk(
    'rooms/fetchRooms',
    async (_, { rejectWithValue }) => {
        try {
            const response = await fetch(API_ENDPOINTS.ROOMS.LIST, {
                method: 'GET',
                headers: getAuthHeaders(),
            });

            if (!response.ok) {
                const errorData = await response.json();
                return rejectWithValue(errorData.message || 'Odalar yüklenemedi');
            }

            const data = await response.json();
            return data.rooms || data; // Support both { rooms: [] } and [] formats
        } catch (error) {
            return rejectWithValue('Bağlantı hatası oluştu');
        }
    }
);

const roomsSlice = createSlice({
    name: 'rooms',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        setRooms: (state, action: PayloadAction<ChatRoom[]>) => {
            state.rooms = action.payload;
        },
        addRoom: (state, action: PayloadAction<ChatRoom>) => {
            // Check if room already exists to avoid duplicates
            const existingRoom = state.rooms.find(room => room.id === action.payload.id);
            if (!existingRoom) {
                state.rooms.unshift(action.payload); // Add to the beginning of the list
            }
        },
        updateRoom: (state, action: PayloadAction<ChatRoom>) => {
            const index = state.rooms.findIndex(room => room.id === action.payload.id);
            if (index !== -1) {
                state.rooms[index] = action.payload;
            }
        },
        removeRoom: (state, action: PayloadAction<string>) => {
            state.rooms = state.rooms.filter(room => room.id !== action.payload);
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchRooms.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchRooms.fulfilled, (state, action) => {
                state.isLoading = false;
                state.rooms = action.payload;
                state.error = null;
            })
            .addCase(fetchRooms.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });
    },
});

export const { clearError, setRooms, addRoom, updateRoom, removeRoom } = roomsSlice.actions;
export default roomsSlice.reducer;

