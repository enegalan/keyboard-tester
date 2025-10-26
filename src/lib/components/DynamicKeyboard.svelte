<script lang="ts">
  import type { KeyboardLayout, KeyLayout } from '$lib/utils/keyboard-layouts';
  let {
    layout,
    pressedKeys,
    testedKeys
  } = $props<{
    layout: KeyboardLayout;
    pressedKeys: Set<string>;
    testedKeys: Set<string>;
  }>();
  function getKeyClasses(key: KeyLayout): string {
    const classes = ['keyboard-key'];
    if (pressedKeys.has(key.code)) classes.push('active');
    if (testedKeys.has(key.code)) classes.push('tested');
    if (key.special) classes.push('special');
    if (key.invisible) classes.push('invisible');
    return classes.join(' ');
  }
  function getKeyStyle(key: KeyLayout): string {
    const width = key.width || 1;
    const margin = key.margin || '';
    return `flex: ${width} 0 0;${margin ? ` margin: ${margin};` : ''}`;
  }
  function hasShiftLabel(key: any): boolean {
    return key.shiftLabel !== undefined;
  }
  function getShiftLabel(key: any): string {
    return key.shiftLabel;
  }
  const hasNumpad = $derived(layout.hasNumpad !== false);
  // Function keys row (first row) - spans full width
  const functionKeysRow = $derived(hasNumpad ? layout.rows[0] : null);
  // Main keyboard rows (without function keys)
  const mainKeyboardRows = $derived(
    hasNumpad ? layout.rows.slice(1, 6) : layout.rows
  );
  const navigationRows = $derived([
    // Navigation keys section
    [
      { code: 'Insert', label: 'Ins', special: true },
      { code: 'Home', label: 'Home', special: true },
      { code: 'PageUp', label: 'PgUp', special: true }
    ],
    [
      { code: 'Delete', label: 'Del', special: true },
      { code: 'End', label: 'End', special: true },
      { code: 'PageDown', label: 'PgDn', special: true }
    ]
  ]);
  const arrowRows = $derived([
    // Arrow keys section (T-shape)
    [
      { code: 'ArrowUp', label: '↑', special: true, width: 0.1 }
    ],
    [
      { code: 'ArrowLeft', label: '←', special: true },
      { code: 'ArrowDown', label: '↓', special: true },
      { code: 'ArrowRight', label: '→', special: true }
    ]
  ]);
  const numpadRows = $derived([
    [
      { code: 'NumLock', label: 'Num', special: true },
      { code: 'NumpadDivide', label: '/', special: true },
      { code: 'NumpadMultiply', label: '*', special: true },
      { code: 'NumpadSubtract', label: '-', special: true }
    ],
    [
      { code: 'Numpad7', label: 'Home', shiftLabel: '7', special: true },
      { code: 'Numpad8', label: '↑', shiftLabel: '8', special: true },
      { code: 'Numpad9', label: 'PgUp', shiftLabel: '9', special: true },
      { code: 'NumpadAdd', label: '+', special: true, width: 1 }
    ],
    [
      { code: 'Numpad4', label: '←', shiftLabel: '4', special: true },
      { code: 'Numpad5', label: '', shiftLabel: '5', special: true },
      { code: 'Numpad6', label: '→', shiftLabel: '6', special: true },
      { code: 'NumpadAdd', label: '+', special: true, width: 1 }
    ],
    [
      { code: 'Numpad1', label: 'End', shiftLabel: '1', special: true },
      { code: 'Numpad2', label: '↓', shiftLabel: '2', special: true },
      { code: 'Numpad3', label: 'PgDn', shiftLabel: '3', special: true },
      { code: 'NumpadEnter', label: 'Enter', special: true, width: 1 }
    ],
    [
      { code: 'Numpad0', label: '0', special: true, width: 3 },
      { code: 'NumpadDecimal', label: '.', width: 0.25, special: true },
      { code: 'NumpadEnter', label: 'Enter', special: true, width: .25 }
    ]
  ]);
</script>
<div class="keyboard-container">
  <div class="unified-keyboard glass-keyboard">
    <!-- Function Keys Row (only show if layout has numpad) -->
    {#if hasNumpad && functionKeysRow}
      <div class="function-keys-section">
        <div class="keyboard-row">
          {#each functionKeysRow as key}
            <button
              class={getKeyClasses(key)}
              style={getKeyStyle(key)}
            >
              {#if hasShiftLabel(key)}
                <div class="key-content">
                  <div class="key-shift">{getShiftLabel(key)}</div>
                  <div class="key-normal">{key.label}</div>
                </div>
              {:else}
                {key.label}
              {/if}
            </button>
          {/each}
        </div>
      </div>
    {/if}
    <!-- Main Keyboard and Navigation Section -->
    <div class="main-content-section">
      <!-- Main Keyboard Section -->
      <div class="main-keyboard-section">
        {#each mainKeyboardRows as row}
          <div class="keyboard-row">
            {#each row as key}
              <button
                class={getKeyClasses(key)}
                style={getKeyStyle(key)}
              >
                {#if hasShiftLabel(key)}
                  <div class="key-content">
                    <div class="key-shift">{getShiftLabel(key)}</div>
                    <div class="key-normal">{key.label}</div>
                  </div>
                {:else}
                  {key.label}
                {/if}
              </button>
            {/each}
          </div>
        {/each}
      </div>
    <!-- Navigation and Arrow Keys Section (only show if layout has numpad) -->
    {#if hasNumpad}
      <div class="navigation-arrow-section">
        <!-- Navigation Keys -->
        <div class="navigation-section">
          {#each navigationRows as row}
            <div class="keyboard-row">
              {#each row as key}
                <button
                  class={getKeyClasses(key)}
                  style={getKeyStyle(key)}
                >
                  {#if hasShiftLabel(key)}
                    <div class="key-content">
                      <div class="key-shift">{getShiftLabel(key)}</div>
                      <div class="key-normal">{key.label}</div>
                    </div>
                  {:else}
                    {key.label}
                  {/if}
                </button>
              {/each}
            </div>
          {/each}
        </div>
        <!-- Arrow Keys -->
        <div class="arrow-section">
          {#each arrowRows as row}
            <div class="keyboard-row">
              {#each row as key}
                <button
                  class={getKeyClasses(key)}
                  style={getKeyStyle(key)}
                >
                  {#if hasShiftLabel(key)}
                    <div class="key-content">
                      <div class="key-shift">{getShiftLabel(key)}</div>
                      <div class="key-normal">{key.label}</div>
                    </div>
                  {:else}
                    {key.label}
                  {/if}
                </button>
              {/each}
            </div>
          {/each}
        </div>
      </div>
    {/if}
    <!-- Numpad Section (only show if layout has numpad) -->
    {#if hasNumpad}
      <div class="numpad-section">
        {#each numpadRows as row}
          <div class="keyboard-row">
            {#each row as key}
              <button
                class={getKeyClasses(key)}
                style={getKeyStyle(key)}
              >
                {#if hasShiftLabel(key)}
                  <div class="key-content">
                    <div class="key-shift">{getShiftLabel(key)}</div>
                    <div class="key-normal">{key.label}</div>
                  </div>
                {:else}
                  {key.label}
                {/if}
              </button>
            {/each}
          </div>
        {/each}
      </div>
    {/if}
    </div>
  </div>
</div>
<style>
  .keyboard-container {
    display: flex;
    justify-content: center;
    padding: 1rem;
  }
  .unified-keyboard {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
    padding: 1.5rem;
    border-radius: 1rem;
    flex: 1;
  }
  .function-keys-section {
    width: 100%;
    margin-bottom: 0.5rem;
  }
  .main-content-section {
    display: flex;
    gap: 1rem;
    align-items: flex-start;
    width: 100%;
  }
  .main-keyboard-section {
    flex: 1;
    max-width: 800px;
  }
  .navigation-section {
    flex: 0 0 auto;
    width: 180px;
  }
  .navigation-arrow-section {
    flex: 0 0 auto;
    width: 180px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
  }
  .arrow-section {
    flex: 0 0 auto;
  }
  .numpad-section {
    flex: 0 0 auto;
    width: 200px;
  }
  .keyboard-row {
    display: flex;
  }
  .keyboard-key {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 3.5rem;
    padding: 0.875rem 1.25rem;
    border: 1px solid #2d3748;
    border-radius: 0.25rem;
    background: linear-gradient(145deg, #f7fafc, #edf2f7);
    color: #2d3748;
    font-size: 0.875rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s ease;
    position: relative;
  }
  .keyboard-key:hover {
    background: linear-gradient(145deg, #ffffff, #f7fafc);
    transform: translateY(-1px);
    box-shadow:
      0 4px 8px rgba(0, 0, 0, 0.15),
      0 2px 4px rgba(0, 0, 0, 0.1),
      inset 0 1px 0 rgba(255, 255, 255, 0.9);
  }
  .keyboard-key.active {
    background: linear-gradient(145deg, #4a5568, #2d3748);
    color: white;
    transform: translateY(2px);
    box-shadow:
      0 1px 2px rgba(0, 0, 0, 0.2),
      inset 0 2px 4px rgba(0, 0, 0, 0.3);
    border-color: #1a202c;
  }
  .keyboard-key.tested {
    background: linear-gradient(145deg, #48bb78, #38a169);
    color: white;
    border-color: #2f855a;
    box-shadow:
      0 2px 4px rgba(0, 0, 0, 0.1),
      0 1px 2px rgba(0, 0, 0, 0.06),
      inset 0 1px 0 rgba(255, 255, 255, 0.3);
  }
  .keyboard-key.special {
    background: linear-gradient(145deg, #e2e8f0, #cbd5e0);
    color: #4a5568;
    border-color: #a0aec0;
    font-weight: 700;
    font-size: 0.8rem;
  }
  .keyboard-key.special:hover {
    background: linear-gradient(145deg, #f7fafc, #e2e8f0);
    color: #2d3748;
    transform: translateY(-1px);
    box-shadow:
      0 4px 8px rgba(0, 0, 0, 0.15),
      0 2px 4px rgba(0, 0, 0, 0.1),
      inset 0 1px 0 rgba(255, 255, 255, 0.9);
  }
  .keyboard-key.special.active {
    background: linear-gradient(145deg, #4a5568, #2d3748);
    color: white;
    transform: translateY(2px);
    box-shadow:
      0 1px 2px rgba(0, 0, 0, 0.2),
      inset 0 2px 4px rgba(0, 0, 0, 0.3);
    border-color: #1a202c;
  }
  .keyboard-key.special.tested {
    background: linear-gradient(145deg, #48bb78, #38a169);
    color: white;
    border-color: #2f855a;
    box-shadow:
      0 2px 4px rgba(0, 0, 0, 0.1),
      0 1px 2px rgba(0, 0, 0, 0.06),
      inset 0 1px 0 rgba(255, 255, 255, 0.3);
  }
  .key-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    line-height: 1.2;
    text-align: center;
    gap: 0.25rem;
  }
  .key-normal {
    font-size: 0.9rem;
    font-weight: 600;
    color: inherit;
  }
  .key-shift {
    font-size: 0.75rem;
    font-weight: 500;
    opacity: 0.8;
    margin-bottom: 0.125rem;
    color: inherit;
  }
  .keyboard-key.invisible {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    cursor: default !important;
    pointer-events: none;
  }
  .keyboard-key.invisible:hover {
    background: transparent !important;
    transform: none !important;
    box-shadow: none !important;
  }
  .keyboard-key.invisible.active {
    background: transparent !important;
    transform: none !important;
    box-shadow: none !important;
  }
  .keyboard-key.invisible.tested {
    background: transparent !important;
    box-shadow: none !important;
  }
  @media (max-width: 768px) {
    .keyboard-container {
      padding: 0.5rem;
    }
    .unified-keyboard {
      gap: 1rem;
    }
    .main-content-section {
      flex-direction: column;
      align-items: center;
      gap: 1.5rem;
    }
    .navigation-section,
    .numpad-section {
      width: 100%;
      max-width: 300px;
    }
  }
</style>
