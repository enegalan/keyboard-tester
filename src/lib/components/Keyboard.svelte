<script lang="ts">
    import { onMount, onDestroy } from 'svelte';
    import { keyPressStore } from '../stores/keypress.js';
    import { keyboardLayout, getAllKeys } from '../utils/keymap.js';
    import Key from './Key.svelte';
    import type { KeyState } from '../utils/keymap.js';
    interface KeyPressState {
        keys: Record<string, KeyState>;
        totalKeys: number;
        testedKeys: number;
        isListening: boolean;
    }
    let keyPressState = $state<KeyPressState>({
        keys: {},
        totalKeys: 0,
        testedKeys: 0,
        isListening: false
    });
    // Subscribe to the store
    $effect(() => {
        const unsubscribe = keyPressStore.subscribe((state: KeyPressState) => {
            keyPressState = { ...state };
        });
        return unsubscribe;
    });
    onMount(() => {
        // Initialize the store with all keys
        const allKeys = getAllKeys();
        const keyCodes = allKeys.map(key => key.code);
        keyPressStore.initialize(keyCodes);
        // Set up keyboard event listeners
        const handleKeyDown = (event: KeyboardEvent) => {
            event.preventDefault();
            const code = event.code;
            keyPressStore.pressKey(code);
        };
        const handleKeyUp = (event: KeyboardEvent) => {
            event.preventDefault();
            const code = event.code;
            keyPressStore.releaseKey(code);
        };
        // Add event listeners
        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('keyup', handleKeyUp);
        // Cleanup function
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('keyup', handleKeyUp);
        };
    });
    onDestroy(() => {
        keyPressStore.stopListening();
    });
    function resetTest() {
        keyPressStore.reset();
    }
    let progressPercentage = $derived(
        keyPressState.totalKeys > 0
            ? Math.round((keyPressState.testedKeys / keyPressState.totalKeys) * 100)
            : 0
    );
</script>
<div class="keyboard-container">
    <!-- Header with progress -->
    <div class="mb-6">
        <div class="flex justify-between items-center mb-4">
            <h1 class="text-2xl font-bold text-gray-800">Keyboard Tester</h1>
            <button
                onclick={resetTest}
                class="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
            >
                Reset Test
            </button>
        </div>
        <div class="mb-2">
            <div class="flex justify-between text-sm text-gray-600 mb-1">
                <span>Progress: {keyPressState.testedKeys} / {keyPressState.totalKeys} keys tested</span>
                <span>{progressPercentage}%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
                <div
                    class="bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style="width: {progressPercentage}%"
                ></div>
            </div>
        </div>
        <p class="text-sm text-gray-600">
            Press any key on your keyboard to test it. Keys will light up when pressed and stay highlighted once tested.
        </p>
    </div>
    <!-- Keyboard Layout -->
    <div class="keyboard-layout">
        {#each keyboardLayout as row, rowIndex}
        <div class="keyboard-row">
            {#each row as keyInfo}
            {@const keyState = keyPressState.keys[keyInfo.code] || { isPressed: false, hasBeenPressed: false, pressCount: 0 }}
            <Key {keyInfo} {keyState} />
            {/each}
        </div>
        {/each}
    </div>
    <!-- Instructions -->
    <div class="mt-6 text-center text-sm text-gray-500">
        <p>Press keys on your physical keyboard to test them. The visual keyboard will show which keys work.</p>
    </div>
</div>
