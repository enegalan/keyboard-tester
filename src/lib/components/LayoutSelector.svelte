<script lang="ts">
    import { keyboardLayouts, type KeyboardLayout } from '$lib/utils/keyboard-layouts';
    let { selectedLayout, onLayoutChange, id } = $props<{
        selectedLayout: KeyboardLayout;
        onLayoutChange: (layout: KeyboardLayout) => void;
        id?: string;
    }>();
    let isOpen = $state(false);
    function toggleDropdown() {
        isOpen = !isOpen;
    }
    function selectLayout(layout: KeyboardLayout) {
        onLayoutChange(layout);
        isOpen = false;
    }
    function handleClickOutside(event: MouseEvent) {
        const target = event.target as HTMLElement;
        if (!target.closest('.layout-selector')) isOpen = false;
    }
</script>

<svelte:window onclick={handleClickOutside} />

<div class="layout-selector">
    <button
        id={id}
        onclick={toggleDropdown}
        class="modern-select"
    >
        <span class="selected-text">
            {selectedLayout.flag} {selectedLayout.displayName}
        </span>
        <svg
            class="dropdown-icon {isOpen ? 'open' : ''}"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
        >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
        </svg>
    </button>
    {#if isOpen}
        <div class="dropdown-menu">
            {#each keyboardLayouts as layout}
                <button
                    onclick={() => selectLayout(layout)}
                    class="dropdown-option {selectedLayout.name === layout.name ? 'selected' : ''}"
                >
                <span class="flag">{layout.flag}</span>
                <span class="label">{layout.displayName}</span>
                    {#if selectedLayout.name === layout.name}
                        <svg class="check-icon" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                        </svg>
                    {/if}
                </button>
            {/each}
        </div>
    {/if}
</div>

<style>
.layout-selector {
    position: relative;
    display: inline-block;
}
.modern-select {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: auto;
    min-width: 200px;
    height: 40px;
    padding: 0 12px;
    font-size: 14px;
    font-weight: 500;
    color: #1e293b;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    cursor: pointer;
}
.modern-select:hover {
    background: rgba(255, 255, 255, 0.15);
    border-color: rgba(255, 255, 255, 0.3);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}
.modern-select:focus {
    outline: none;
    background: rgba(255, 255, 255, 0.2);
    border-color: rgba(59, 130, 246, 0.4);
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2), 0 8px 20px rgba(0, 0, 0, 0.15);
}
.selected-text {
    flex: 1;
    text-align: left;
}
.dropdown-icon {
    width: 16px;
    height: 16px;
    margin-left: 8px;
    transition: transform 0.2s ease;
}
.dropdown-icon.open {
    transform: rotate(180deg);
}
.dropdown-menu {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    z-index: 50;
    margin-top: 8px;
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 16px;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
    overflow: hidden;
}
.dropdown-option {
    display: flex;
    align-items: center;
    width: 100%;
    padding: 16px;
    text-align: left;
    font-size: 14px;
    font-weight: 500;
    color: #1e293b;
    background: rgba(255, 255, 255, 0.1);
    border: none;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
}
.dropdown-option::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
    transition: left 0.5s;
}
.dropdown-option:hover {
    background: rgba(59, 130, 246, 0.1);
    transform: translateX(4px);
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
}
.dropdown-option:hover::before {
    left: 100%;
}
.dropdown-option.selected {
    background: linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(147, 51, 234, 0.2));
    color: #1e293b;
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.25);
    border-left: 3px solid #3b82f6;
}
.dropdown-option .flag {
    margin-right: 12px;
    font-size: 18px;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
    transition: transform 0.2s ease;
}
.dropdown-option:hover .flag {
    transform: scale(1.1);
}
.dropdown-option .label {
    flex: 1;
    font-weight: 500;
}
.check-icon {
    width: 18px;
    height: 18px;
    margin-left: 12px;
    color: #3b82f6;
    filter: drop-shadow(0 2px 4px rgba(59, 130, 246, 0.3));
    transition: all 0.2s ease;
}
.dropdown-option:hover .check-icon {
    transform: scale(1.1);
    color: #1d4ed8;
}
</style>
