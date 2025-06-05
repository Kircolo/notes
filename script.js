// script.js

// 1. Grab references to the DOM elements we care about
const stickyNote = document.querySelector('.sticky-note');
const handle = stickyNote.querySelector('.note-handle');

// 2. Track whether we’re currently dragging, and store offset values
let isDragging = false;
let offsetX = 0;
let offsetY = 0;

// 3. When the user presses down on the handle, start tracking
handle.addEventListener('mousedown', (e) => {
  isDragging = true;

  // Compute where inside the note the cursor sits,
  // so the movement feels “natural”
  // e.clientX/Y gives the mouse position on the page
  // stickyNote.offsetLeft/Top gives note’s current position
  offsetX = e.clientX - stickyNote.offsetLeft;
  offsetY = e.clientY - stickyNote.offsetTop;

  // Add a slight visual cue (optional)
  handle.style.opacity = '0.7';
});

// 4. When the user moves the mouse anywhere, update position if dragging
document.addEventListener('mousemove', (e) => {
  if (!isDragging) return;

  // New left/top should follow mouse, minus the original click offset
  const newLeft = e.clientX - offsetX;
  const newTop = e.clientY - offsetY;

  // Apply to the sticky note
  stickyNote.style.left = newLeft + 'px';
  stickyNote.style.top = newTop + 'px';
});

// 5. When the user releases the mouse anywhere, stop dragging
document.addEventListener('mouseup', (e) => {
  if (!isDragging) return;
  isDragging = false;

  // Restore handle appearance
  handle.style.opacity = '1';
});
