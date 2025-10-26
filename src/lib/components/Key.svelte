<script lang="ts">
    import type { KeyInfo } from '../utils/keymap.js';
    import type { KeyState } from '../utils/keymap.js';
    interface Props {
        keyInfo: KeyInfo;
        keyState: KeyState;
    }
    let { keyInfo, keyState }: Props = $props();
    let classes = $derived([
        'keyboard-key',
        keyInfo.type || 'normal',
        keyState.isPressed ? 'active' : '',
        keyState.hasBeenPressed ? 'tested' : '',
        keyInfo.width || 'w-8',
        'h-8',
        'text-xs',
        'font-mono'
    ].filter(Boolean).join(' '));
</script>
<button
    class={classes}
    type="button"
    disabled
    aria-label="Key {keyInfo.label}"
>
    {keyInfo.label}
</button>
