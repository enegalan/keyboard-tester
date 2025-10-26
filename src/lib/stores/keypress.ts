import type { KeyState } from '../utils/keymap.js';

interface KeyPressState {
    keys: Record<string, KeyState>;
    totalKeys: number;
    testedKeys: number;
    isListening: boolean;
}

class KeyPressStore {
    private state = $state<KeyPressState>({
        keys: {},
        totalKeys: 0,
        testedKeys: 0,
        isListening: false
    });
    private subscribers = new Set<(state: KeyPressState) => void>();
    subscribe(callback: (state: KeyPressState) => void) {
        this.subscribers.add(callback);
        callback(this.state);
        return () => {
            this.subscribers.delete(callback);
        };
    }
    private notify() {
        this.subscribers.forEach(callback => callback({ ...this.state }));
    }
    initialize(keyCodes: string[]) {
        const keys: Record<string, KeyState> = {};
        keyCodes.forEach(code => {
            keys[code] = {
                isPressed: false,
                hasBeenPressed: false,
                pressCount: 0
            };
        });
        this.state = {
            ...this.state,
            keys,
            totalKeys: keyCodes.length,
            testedKeys: 0,
            isListening: true
        };
        this.notify();
    }
    pressKey(code: string) {
        const keyState = this.state.keys[code];
        if (!keyState) return;
        const newKeyState = {
            ...keyState,
            isPressed: true,
            hasBeenPressed: true,
            pressCount: keyState.pressCount + 1
        };
        const wasAlreadyTested = keyState.hasBeenPressed;
        const newTestedKeys = wasAlreadyTested ? this.state.testedKeys : this.state.testedKeys + 1;
        this.state = {
            ...this.state,
            keys: {
                ...this.state.keys,
                [code]: newKeyState
            },
            testedKeys: newTestedKeys
        };
        this.notify();
    }
    releaseKey(code: string) {
        const keyState = this.state.keys[code];
        if (!keyState) return;
        this.state = {
            ...this.state,
            keys: {
                ...this.state.keys,
                [code]: {
                    ...keyState,
                    isPressed: false
                }
            }
        };
        this.notify();
    }
    reset() {
        const resetKeys: Record<string, KeyState> = {};
        Object.keys(this.state.keys).forEach(code => {
            resetKeys[code] = {
                isPressed: false,
                hasBeenPressed: false,
                pressCount: 0
            };
        });
        this.state = {
            ...this.state,
            keys: resetKeys,
            testedKeys: 0
        };
        this.notify();
    }
    stopListening() {
        this.state = {
            ...this.state,
            isListening: false
        };
        this.notify();
    }
    startListening() {
        this.state = {
            ...this.state,
            isListening: true
        };
        this.notify();
    }
}

export const keyPressStore = new KeyPressStore();
