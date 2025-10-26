export interface KeyInfo {
    code: string;
    label: string;
    width?: string;
    type?: 'normal' | 'special' | 'space' | 'enter' | 'shift' | 'tab' | 'caps' | 'ctrl' | 'alt' | 'cmd';
}
export interface KeyState {
    isPressed: boolean;
    hasBeenPressed: boolean;
    pressCount: number;
}
export const keyboardLayout: KeyInfo[][] = [
    // Row 1: Function keys
    [
        { code: 'F1', label: 'F1', type: 'special' },
        { code: 'F2', label: 'F2', type: 'special' },
        { code: 'F3', label: 'F3', type: 'special' },
        { code: 'F4', label: 'F4', type: 'special' },
        { code: 'F5', label: 'F5', type: 'special' },
        { code: 'F6', label: 'F6', type: 'special' },
        { code: 'F7', label: 'F7', type: 'special' },
        { code: 'F8', label: 'F8', type: 'special' },
        { code: 'F9', label: 'F9', type: 'special' },
        { code: 'F10', label: 'F10', type: 'special' },
        { code: 'F11', label: 'F11', type: 'special' },
        { code: 'F12', label: 'F12', type: 'special' }
    ],
    // Row 2: Numbers and symbols
    [
        { code: 'Backquote', label: '`', type: 'special' },
        { code: 'Digit1', label: '1', type: 'special' },
        { code: 'Digit2', label: '2', type: 'special' },
        { code: 'Digit3', label: '3', type: 'special' },
        { code: 'Digit4', label: '4', type: 'special' },
        { code: 'Digit5', label: '5', type: 'special' },
        { code: 'Digit6', label: '6', type: 'special' },
        { code: 'Digit7', label: '7', type: 'special' },
        { code: 'Digit8', label: '8', type: 'special' },
        { code: 'Digit9', label: '9', type: 'special' },
        { code: 'Digit0', label: '0', type: 'special' },
        { code: 'Minus', label: '-', type: 'special' },
        { code: 'Equal', label: '=', type: 'special' },
        { code: 'Backspace', label: '⌫', type: 'special', width: 'w-20' }
    ],
    // Row 3: QWERTY
    [
        { code: 'Tab', label: 'Tab', type: 'tab', width: 'w-12' },
        { code: 'KeyQ', label: 'Q' },
        { code: 'KeyW', label: 'W' },
        { code: 'KeyE', label: 'E' },
        { code: 'KeyR', label: 'R' },
        { code: 'KeyT', label: 'T' },
        { code: 'KeyY', label: 'Y' },
        { code: 'KeyU', label: 'U' },
        { code: 'KeyI', label: 'I' },
        { code: 'KeyO', label: 'O' },
        { code: 'KeyP', label: 'P' },
        { code: 'BracketLeft', label: '[', type: 'special' },
        { code: 'BracketRight', label: ']', type: 'special' },
        { code: 'Backslash', label: '\\', type: 'special' }
    ],
    // Row 4: ASDF
    [
        { code: 'CapsLock', label: 'Caps', type: 'caps', width: 'w-16' },
        { code: 'KeyA', label: 'A' },
        { code: 'KeyS', label: 'S' },
        { code: 'KeyD', label: 'D' },
        { code: 'KeyF', label: 'F' },
        { code: 'KeyG', label: 'G' },
        { code: 'KeyH', label: 'H' },
        { code: 'KeyJ', label: 'J' },
        { code: 'KeyK', label: 'K' },
        { code: 'KeyL', label: 'L' },
        { code: 'Semicolon', label: ';', type: 'special' },
        { code: 'Quote', label: "'", type: 'special' },
        { code: 'Enter', label: 'Enter', type: 'enter', width: 'w-20' }
    ],
    // Row 5: ZXCV
    [
        { code: 'ShiftLeft', label: 'Shift', type: 'shift', width: 'w-16' },
        { code: 'KeyZ', label: 'Z' },
        { code: 'KeyX', label: 'X' },
        { code: 'KeyC', label: 'C' },
        { code: 'KeyV', label: 'V' },
        { code: 'KeyB', label: 'B' },
        { code: 'KeyN', label: 'N' },
        { code: 'KeyM', label: 'M' },
        { code: 'Comma', label: ',', type: 'special' },
        { code: 'Period', label: '.', type: 'special' },
        { code: 'Slash', label: '/', type: 'special' },
        { code: 'ShiftRight', label: 'Shift', type: 'shift', width: 'w-16' }
    ],
    // Row 6: Space bar and modifiers
    [
        { code: 'ControlLeft', label: 'Ctrl', type: 'ctrl', width: 'w-12' },
        { code: 'MetaLeft', label: '⌘', type: 'cmd', width: 'w-12' },
        { code: 'AltLeft', label: 'Alt', type: 'alt', width: 'w-12' },
        { code: 'Space', label: 'Space', type: 'space', width: 'w-96' },
        { code: 'AltRight', label: 'Alt', type: 'alt', width: 'w-12' },
        { code: 'MetaRight', label: '⌘', type: 'cmd', width: 'w-12' },
        { code: 'ControlRight', label: 'Ctrl', type: 'ctrl', width: 'w-12' }
    ]
];
// Key mapping for special cases
export const keyCodeMap: Record<string, string> = {
    ' ': 'Space',
    'Enter': 'Enter',
    'Tab': 'Tab',
    'CapsLock': 'CapsLock',
    'Shift': 'ShiftLeft',
    'Control': 'ControlLeft',
    'Alt': 'AltLeft',
    'Meta': 'MetaLeft',
    'ArrowUp': 'ArrowUp',
    'ArrowDown': 'ArrowDown',
    'ArrowLeft': 'ArrowLeft',
    'ArrowRight': 'ArrowRight',
    'Delete': 'Delete',
    'Insert': 'Insert',
    'Home': 'Home',
    'End': 'End',
    'PageUp': 'PageUp',
    'PageDown': 'PageDown',
    'Escape': 'Escape',
    'PrintScreen': 'PrintScreen',
    'ScrollLock': 'ScrollLock',
    'Pause': 'Pause'
};
export function getAllKeys(): KeyInfo[] {
    return keyboardLayout.flat();
}
export function findKeyByCode(code: string): KeyInfo | undefined {
    return getAllKeys().find(key => key.code === code);
}
