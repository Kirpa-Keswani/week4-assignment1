# Notes — Handwritten Components vs shadcn/ui

## What I learned

I built the Modal, Tabs, and Disclosure components myself first using React and TypeScript. After that, I added shadcn/ui Dialog and Tabs so I could compare my implementation with production-ready open-code components.

## Gaps I found in my implementation

### 1. Modal focus handling

My Modal implementation handles Escape, traps keyboard focus inside the modal, and returns focus to the element that opened it.

However, the shadcn Dialog implementation provides a more complete focus-management setup through its underlying dialog primitives. It handles focus behavior and dialog lifecycle more thoroughly than my small hand-written implementation.

### 2. Modal accessibility details

My Modal includes important ARIA attributes such as `role="dialog"`, `aria-modal`, and `aria-labelledby`.

The shadcn Dialog has a more complete structure for accessible dialog content, including separate title and description components and built-in accessibility relationships. My implementation does not provide the same level of built-in structure.

### 3. Tabs keyboard behavior

My Tabs implementation supports Arrow Left, Arrow Right, Home, and End keyboard navigation and uses `role="tab"`, `aria-selected`, `aria-controls`, and `role="tabpanel"`.

The shadcn Tabs implementation provides a more complete reusable tabs system with its own state and keyboard behavior already handled. My implementation is much smaller and only covers the specific behavior I needed for this assignment.

## Main takeaway

Building the components myself helped me understand why keyboard interaction, focus management, and ARIA attributes are important. Comparing them with shadcn showed me that accessible components require more edge-case handling than what is visible in a simple UI.