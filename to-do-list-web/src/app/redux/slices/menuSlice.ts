import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface MenuState {
    title: string | undefined;
    count: number;
}

const initialState: MenuState = {
    title: undefined,
    count: 0,
};

export const menuSlice = createSlice({
    name: "menu",
    initialState,
    reducers: {
        setTitle: (state, action: PayloadAction<string | undefined>) => {
            state.title = action.payload;
        },
        plus: (state) => {
            state.count += 1;
        },
        reset: (state) => {
            state.count = 0;
        },
        setValue: (state, action: PayloadAction<number>) => {
            state.count = action.payload;
        }
    },
    selectors: {
        selectTitle: x => x.title,
        selectCount: x => x.count,
    },
});

export const { setTitle, plus, reset, setValue } = menuSlice.actions;
export const { selectTitle, selectCount } = menuSlice.selectors

export default menuSlice.reducer;