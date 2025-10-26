export interface KeyLayout {
    code: string;
    label: string;
    shiftLabel?: string; // Character when Shift is pressed
    width?: number; // Multiplier for key width (default: 1)
    special?: boolean; // For special keys like Tab, Enter, etc.
    invisible?: boolean; // For invisible spacing keys
    margin?: string;
}
export interface KeyboardLayout {
    name: string;
    displayName: string;
    flag: string; // Emoji flag for the country
    platform: 'windows' | 'mac' | 'linux';
    hasNumpad?: boolean; // Whether this layout includes a numpad (default: true)
    rows: KeyLayout[][];
}
export const keyboardLayouts: KeyboardLayout[] = [
    // === STANDARD LAYOUTS ===
    // ANSI 104 (Full-size US keyboard) - Realistic layout
    {
        name: 'ansi-104',
        displayName: 'ANSI 104 (Full-size US)',
        flag: '🇺🇸',
        platform: 'windows',
        rows: [
            // Function keys row
            [
                { code: 'Escape', label: 'Esc', special: true, margin: '0 3rem 0 0' },
                { code: 'F1', label: 'F1', special: true },
                { code: 'F2', label: 'F2', special: true },
                { code: 'F3', label: 'F3', special: true },
                { code: 'F4', label: 'F4', special: true },
                { code: 'F5', label: 'F5', special: true },
                { code: 'F6', label: 'F6', special: true },
                { code: 'F7', label: 'F7', special: true },
                { code: 'F8', label: 'F8', special: true },
                { code: 'F9', label: 'F9', special: true },
                { code: 'F10', label: 'F10', special: true },
                { code: 'F11', label: 'F11', special: true },
                { code: 'F12', label: 'F12', special: true, margin: '0 0.75rem 0 0' },
                { code: 'PrintScreen', label: 'PrtSc', special: true, width: 1.2, margin: '0 0 0 0.05rem' },
                { code: 'ScrollLock', label: 'ScrLk', special: true, width: 1.2 },
                { code: 'Pause', label: 'Pause', special: true, width: 1.2 },
                // Invisible spacing keys
                { code: 'Invisible1', label: '', invisible: true },
                { code: 'Invisible2', label: '', invisible: true },
                { code: 'Invisible3', label: '', invisible: true },
                { code: 'Invisible4', label: '', invisible: true },
                { code: 'Invisible5', label: '', invisible: true },
                { code: 'Invisible6', label: '', invisible: true },
            ],
            // Number row
            [
                { code: 'Backquote', label: '`', shiftLabel: '~' },
                { code: 'Digit1', label: '1', shiftLabel: '!' },
                { code: 'Digit2', label: '2', shiftLabel: '@' },
                { code: 'Digit3', label: '3', shiftLabel: '#' },
                { code: 'Digit4', label: '4', shiftLabel: '$' },
                { code: 'Digit5', label: '5', shiftLabel: '%' },
                { code: 'Digit6', label: '6', shiftLabel: '^' },
                { code: 'Digit7', label: '7', shiftLabel: '&' },
                { code: 'Digit8', label: '8', shiftLabel: '*' },
                { code: 'Digit9', label: '9', shiftLabel: '(' },
                { code: 'Digit0', label: '0', shiftLabel: ')' },
                { code: 'Minus', label: '-', shiftLabel: '_' },
                { code: 'Equal', label: '=', shiftLabel: '+' },
                { code: 'Backspace', label: '⌫', width: 6, special: true }
            ],
            // Q row
            [
                { code: 'Tab', label: 'Tab', width: 1.75, special: true },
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
                { code: 'BracketLeft', label: '[', shiftLabel: '{' },
                { code: 'BracketRight', label: ']', shiftLabel: '}' },
                { code: 'Backslash', label: '\\', shiftLabel: '|', width: 1.5 }
            ],
            // A row
            [
                { code: 'CapsLock', label: 'Caps', width: 2.0, special: true },
                { code: 'KeyA', label: 'A' },
                { code: 'KeyS', label: 'S' },
                { code: 'KeyD', label: 'D' },
                { code: 'KeyF', label: 'F' },
                { code: 'KeyG', label: 'G' },
                { code: 'KeyH', label: 'H' },
                { code: 'KeyJ', label: 'J' },
                { code: 'KeyK', label: 'K' },
                { code: 'KeyL', label: 'L' },
                { code: 'Semicolon', label: ';', shiftLabel: ':' },
                { code: 'Quote', label: "'", shiftLabel: '"' },
                { code: 'Enter', label: 'Enter', width: 2.25, special: true, margin: '0 0 0 0.25rem' }
            ],
            // Z row
            [
                { code: 'ShiftLeft', label: 'Shift', width: 7, special: true },
                { code: 'KeyZ', label: 'Z' },
                { code: 'KeyX', label: 'X' },
                { code: 'KeyC', label: 'C' },
                { code: 'KeyV', label: 'V' },
                { code: 'KeyB', label: 'B' },
                { code: 'KeyN', label: 'N' },
                { code: 'KeyM', label: 'M' },
                { code: 'Comma', label: ',', shiftLabel: '<' },
                { code: 'Period', label: '.', shiftLabel: '>' },
                { code: 'Slash', label: '/', shiftLabel: '?' },
                { code: 'ShiftRight', label: 'Shift', width: 7, special: true }
            ],
            // Bottom row
            [
                { code: 'ControlLeft', label: 'Ctrl', width: 1.25, special: true },
                { code: 'MetaLeft', label: 'Win', width: 1.25, special: true },
                { code: 'AltLeft', label: 'Alt', width: 1.25, special: true },
                { code: 'Space', label: 'Space', width: 6.25 },
                { code: 'AltRight', label: 'Alt', width: 1.25, special: true },
                { code: 'MetaRight', label: 'Win', width: 1.25, special: true },
                { code: 'ControlRight', label: 'Ctrl', width: 1.25, special: true }
            ]
        ]
    },
    // ISO 105 (Full-size European keyboard)
    {
        name: 'iso-105',
        displayName: 'ISO 105 (Full-size EU)',
        flag: '🇪🇺',
        platform: 'windows',
        rows: [
            // Function keys row
            [
                { code: 'Escape', label: 'Esc', special: true, margin: '0 3rem 0 0' },
                { code: 'F1', label: 'F1', special: true },
                { code: 'F2', label: 'F2', special: true },
                { code: 'F3', label: 'F3', special: true },
                { code: 'F4', label: 'F4', special: true },
                { code: 'F5', label: 'F5', special: true },
                { code: 'F6', label: 'F6', special: true },
                { code: 'F7', label: 'F7', special: true },
                { code: 'F8', label: 'F8', special: true },
                { code: 'F9', label: 'F9', special: true },
                { code: 'F10', label: 'F10', special: true },
                { code: 'F11', label: 'F11', special: true },
                { code: 'F12', label: 'F12', special: true, margin: '0 0.75rem 0 0' },
                { code: 'PrintScreen', label: 'PrtSc', special: true, width: 1.2, margin: '0 0 0 0.05rem' },
                { code: 'ScrollLock', label: 'ScrLk', special: true, width: 1.2 },
                { code: 'Pause', label: 'Pause', special: true, width: 1.2 },
                // Invisible spacing keys
                { code: 'Invisible1', label: '', invisible: true },
                { code: 'Invisible2', label: '', invisible: true },
                { code: 'Invisible3', label: '', invisible: true },
                { code: 'Invisible4', label: '', invisible: true },
                { code: 'Invisible5', label: '', invisible: true },
                { code: 'Invisible6', label: '', invisible: true },
            ],
            [
                { code: 'Backquote', label: '`', shiftLabel: '¬' },
                { code: 'Digit1', label: '1', shiftLabel: '!' },
                { code: 'Digit2', label: '2', shiftLabel: '@' },
                { code: 'Digit3', label: '3', shiftLabel: '£' },
                { code: 'Digit4', label: '4', shiftLabel: '$' },
                { code: 'Digit5', label: '5', shiftLabel: '%' },
                { code: 'Digit6', label: '6', shiftLabel: '^' },
                { code: 'Digit7', label: '7', shiftLabel: '&' },
                { code: 'Digit8', label: '8', shiftLabel: '*' },
                { code: 'Digit9', label: '9', shiftLabel: '(' },
                { code: 'Digit0', label: '0', shiftLabel: ')' },
                { code: 'Minus', label: '-', shiftLabel: '_' },
                { code: 'Equal', label: '=', shiftLabel: '+' },
                { code: 'Backspace', label: '⌫', width: 6, special: true }
            ],
            [
                { code: 'Tab', label: 'Tab', width: 1.75, special: true },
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
                { code: 'BracketLeft', label: '[', shiftLabel: '{' },
                { code: 'BracketRight', label: ']', shiftLabel: '}' },
                { code: 'Enter', label: '', width: 0, special: true },
                { code: 'Enter', label: 'Enter', width: 2.5, special: true }
            ],
            [
                { code: 'CapsLock', label: 'Caps', width: 2.0, special: true },
                { code: 'KeyA', label: 'A' },
                { code: 'KeyS', label: 'S' },
                { code: 'KeyD', label: 'D' },
                { code: 'KeyF', label: 'F' },
                { code: 'KeyG', label: 'G' },
                { code: 'KeyH', label: 'H' },
                { code: 'KeyJ', label: 'J' },
                { code: 'KeyK', label: 'K' },
                { code: 'KeyL', label: 'L' },
                { code: 'Semicolon', label: ';', shiftLabel: ':' },
                { code: 'Quote', label: "'", shiftLabel: '@' },
                { code: 'Hash', label: '#', shiftLabel: '~', special: true },
                { code: 'Enter', label: '', width: 1.5, special: true },
            ],
            [
                { code: 'ShiftLeft', label: 'Shift', width: 1.5, special: true },
                { code: 'Backslash', label: '\\', shiftLabel: '|', special: true },
                { code: 'KeyZ', label: 'Z' },
                { code: 'KeyX', label: 'X' },
                { code: 'KeyC', label: 'C' },
                { code: 'KeyV', label: 'V' },
                { code: 'KeyB', label: 'B' },
                { code: 'KeyN', label: 'N' },
                { code: 'KeyM', label: 'M' },
                { code: 'Comma', label: ',', shiftLabel: '<' },
                { code: 'Period', label: '.', shiftLabel: '>' },
                { code: 'Slash', label: '/', shiftLabel: '?' },
                { code: 'ShiftRight', label: 'Shift', width: 7, special: true }
            ],
            [
                { code: 'ControlLeft', label: 'Ctrl', width: 1.25, special: true },
                { code: 'MetaLeft', label: 'Win', width: 1.25, special: true },
                { code: 'AltLeft', label: 'Alt', width: 1.25, special: true },
                { code: 'Space', label: 'Space', width: 6.25 },
                { code: 'AltRight', label: 'AltGr', width: 1.25, special: true },
                { code: 'MetaRight', label: 'Win', width: 1.25, special: true },
                { code: 'ControlRight', label: 'Ctrl', width: 1.25, special: true }
            ],
            // Navigation and arrow keys section (compact realistic layout)
            [
                { code: 'Insert', label: 'Ins', special: true },
                { code: 'Home', label: 'Home', special: true },
                { code: 'PageUp', label: 'PgUp', special: true },
                { code: 'Delete', label: 'Del', special: true },
                { code: 'End', label: 'End', special: true },
                { code: 'PageDown', label: 'PgDn', special: true }
            ],
            // Compact arrow keys section (2x2 grid)
            [
                { code: 'ArrowUp', label: '↑', special: true },
                { code: 'ArrowLeft', label: '←', special: true },
                { code: 'ArrowDown', label: '↓', special: true },
                { code: 'ArrowRight', label: '→', special: true }
            ]
        ]
    },
    // Default 60% (Compact keyboard) - Realistic layout
    {
        name: 'default-60',
        displayName: 'Default 60%',
        flag: '⌨️',
        platform: 'windows',
        hasNumpad: false,
        rows: [
            // Number row
            [
                { code: 'Escape', label: 'Esc', special: true },
                { code: 'Backquote', label: '`' },
                { code: 'Digit1', label: '1' },
                { code: 'Digit2', label: '2' },
                { code: 'Digit3', label: '3' },
                { code: 'Digit4', label: '4' },
                { code: 'Digit5', label: '5' },
                { code: 'Digit6', label: '6' },
                { code: 'Digit7', label: '7' },
                { code: 'Digit8', label: '8' },
                { code: 'Digit9', label: '9' },
                { code: 'Digit0', label: '0' },
                { code: 'Minus', label: '-' },
                { code: 'Equal', label: '=' },
                { code: 'Backspace', label: '⌫', width: 5, special: true }
            ],
            // Q row
            [
                { code: 'Tab', label: 'Tab', width: 1.75, special: true },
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
                { code: 'BracketLeft', label: '[', shiftLabel: '{' },
                { code: 'BracketRight', label: ']', shiftLabel: '}' },
                { code: 'Backslash', label: '\\', shiftLabel: '|', width: 1.5 }
            ],
            // A row
            [
                { code: 'CapsLock', label: 'Caps', width: 2.0, special: true },
                { code: 'KeyA', label: 'A' },
                { code: 'KeyS', label: 'S' },
                { code: 'KeyD', label: 'D' },
                { code: 'KeyF', label: 'F' },
                { code: 'KeyG', label: 'G' },
                { code: 'KeyH', label: 'H' },
                { code: 'KeyJ', label: 'J' },
                { code: 'KeyK', label: 'K' },
                { code: 'KeyL', label: 'L' },
                { code: 'Semicolon', label: ';', shiftLabel: ':' },
                { code: 'Quote', label: "'", shiftLabel: '"' },
                { code: 'Enter', label: 'Enter', width: 2.25, special: true, margin: '0 0 0 0.25rem' }
            ],
            // Z row
            [
                { code: 'ShiftLeft', label: 'Shift', width: 2.25, special: true },
                { code: 'KeyZ', label: 'Z' },
                { code: 'KeyX', label: 'X' },
                { code: 'KeyC', label: 'C' },
                { code: 'KeyV', label: 'V' },
                { code: 'KeyB', label: 'B' },
                { code: 'KeyN', label: 'N' },
                { code: 'KeyM', label: 'M' },
                { code: 'Comma', label: ',', shiftLabel: '<' },
                { code: 'Period', label: '.', shiftLabel: '>' },
                { code: 'Slash', label: '/', shiftLabel: '?' },
                { code: 'ShiftRight', label: 'Shift', width: 3.0, special: true }
            ],
            // Bottom row
            [
                { code: 'ControlLeft', label: 'Ctrl', width: 1.25, special: true },
                { code: 'MetaLeft', label: 'Win', width: 1.25, special: true },
                { code: 'AltLeft', label: 'Alt', width: 1.25, special: true },
                { code: 'Space', label: 'Space', width: 6.25 },
                { code: 'AltRight', label: 'Alt', width: 1.25, special: true },
                { code: 'MetaRight', label: 'Win', width: 1.25, special: true },
                { code: 'ControlRight', label: 'Ctrl', width: 1.25, special: true }
            ]
        ]
    },
];
export function getLayoutByName(name: string): KeyboardLayout | undefined {
    return keyboardLayouts.find(layout => layout.name === name);
}
export function getDefaultLayout(): KeyboardLayout {
  return keyboardLayouts[0]; // QWERTY Windows as default
}
export function getLayoutsByPlatform(platform: 'windows' | 'mac' | 'linux'): KeyboardLayout[] {
    return keyboardLayouts.filter(layout => layout.platform === platform);
}