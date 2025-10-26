<script lang="ts">
  import { onMount } from 'svelte';
  import LayoutSelector from '$lib/components/LayoutSelector.svelte';
  import DynamicKeyboard from '$lib/components/DynamicKeyboard.svelte';
  import { getDefaultLayout, type KeyboardLayout } from '$lib/utils/keyboard-layouts';
  let pressedKeys = $state<Set<string>>(new Set());
  let testedKeys = $state<Set<string>>(new Set());
  let selectedLayout = $state<KeyboardLayout>(getDefaultLayout());
  onMount(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      event.preventDefault();
      pressedKeys = new Set([...pressedKeys, event.code]);
      testedKeys = new Set([...testedKeys, event.code]);
    };
    const handleKeyUp = (event: KeyboardEvent) => {
      event.preventDefault();
      const newPressedKeys = new Set(pressedKeys);
      newPressedKeys.delete(event.code);
      pressedKeys = newPressedKeys;
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
    };
  });
  function resetTest() {
    pressedKeys = new Set();
    testedKeys = new Set();
  }
  function handleLayoutChange(layout: KeyboardLayout) {
    selectedLayout = layout;
    resetTest();
  }
  function handleContainerClick() {
    const container = document.querySelector('.keyboard-container') as HTMLElement;
    if (container) container.focus();
  }
  
  function handleContainerKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const container = document.querySelector('.keyboard-container') as HTMLElement;
      if (container) container.focus();
    }
  }
</script>
<div class="min-h-screen bg-gray-50 py-8">
  <div class="container mx-auto px-4">
    <div class="keyboard-container" tabindex="0" role="button" aria-label="Keyboard testing area - click to focus" style="outline: none;" onclick={handleContainerClick} onkeydown={handleContainerKeyDown}>
      <div class="mb-6">
        <div class="flex justify-between items-center mb-4">
          <h1 class="text-2xl font-bold text-gray-800">Keyboard Tester</h1>
          <div class="flex items-center space-x-4">
            <button onclick={resetTest} class="glass-button px-4 py-2">
              Reset Test
            </button>
          </div>
        </div>
        <!-- Layout Selector -->
        <div class="mb-6">
          <label for="layout-selector" class="block text-sm font-medium text-gray-700 mb-2">
            Select Keyboard Layout:
          </label>
          <LayoutSelector
            id="layout-selector"
            selectedLayout={selectedLayout}
            onLayoutChange={handleLayoutChange}
          />
        </div>
        <div class="mb-2">
          <div class="flex justify-between text-sm text-gray-600 mb-1">
            <span>Progress: {testedKeys.size} / {selectedLayout.rows.flat().length} keys tested</span>
            <span>{Math.round((testedKeys.size / selectedLayout.rows.flat().length) * 100)}%</span>
          </div>
          <div class="progress-container">
            <div
              class="progress-bar h-2 rounded-full transition-all duration-300"
              style="width: {(testedKeys.size / selectedLayout.rows.flat().length) * 100}%"
            ></div>
          </div>
        </div>
        <p class="text-sm text-gray-600">
          <strong>Instructions:</strong> Click on this area and then press any key on your physical keyboard. Keys will light up when pressed and remain highlighted once tested.
        </p>
        <!-- Status Panel -->
        <div class="mt-4 glass-panel">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-3">
              <div class="flex items-center space-x-2">
                <div class="w-3 h-3 rounded-full {pressedKeys.size > 0 ? 'bg-green-500 animate-pulse' : 'bg-gray-400'} shadow-lg"></div>
                <span class="text-sm font-medium text-gray-700">
                  {pressedKeys.size > 0 ? 'Listening for keys...' : 'Ready to test'}
                </span>
              </div>
            </div>
            <div class="text-xs text-gray-500">
              {pressedKeys.size > 0 ? 'Active' : 'Waiting'}
            </div>
          </div>
          <!-- Fixed height container to prevent layout shift -->
          <div class="mt-3 pt-3 border-t border-white/20 min-h-[80px]">
            {#if pressedKeys.size > 0}
              <div class="flex items-center space-x-2 mb-2">
                <svg class="w-4 h-4 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" style="width: 16px; height: 16px;">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
                <span class="text-sm font-medium text-gray-700">Active keys:</span>
              </div>
              <div class="flex flex-wrap gap-1">
                {#each Array.from(pressedKeys) as keyCode}
                  <span class="glass-key-tag">
                    {keyCode}
                  </span>
                {/each}
              </div>
            {:else}
              <div class="flex items-center space-x-2 text-gray-500">
                <svg class="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" style="width: 16px; height: 16px;">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
                </svg>
                <span class="text-sm">Press any key to start</span>
              </div>
            {/if}
          </div>
        </div>
      </div>
      <!-- Dynamic keyboard layout -->
      <DynamicKeyboard
        layout={selectedLayout}
        pressedKeys={pressedKeys}
        testedKeys={testedKeys}
      />
      <!-- Instructions -->
      <div class="mt-6 text-center text-sm text-gray-500">
        <p>Press keys on your physical keyboard to test them. The visual keyboard will show which keys work.</p>
      </div>
    </div>
  </div>
</div>
