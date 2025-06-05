// script.js

// ───────────────────────────────────────────────────────────────────────────────
// 1. Grab references to elements
// ───────────────────────────────────────────────────────────────────────────────
const addNoteBtn    = document.getElementById('add-note-btn');
const noteTemplate  = document.getElementById('note-template');
const noteContainer = document.getElementById('note-container');

const modeSelect  = document.getElementById('mode-select');
const toolSelect  = document.getElementById('tool-select');
const colorSelect = document.getElementById('color-select');

// ───────────────────────────────────────────────────────────────────────────────
// 2. Drag‐and‐drop state (unchanged from before, except variable names tweaked)
// ───────────────────────────────────────────────────────────────────────────────
let currentNote   = null;
let offsetX       = 0;
let offsetY       = 0;
let isDragging    = false;
let zIndexCounter = 1;

/**
 * ──────────────────────────────────────────────────────────────────────────────
 * 3. attachDragHandlers(noteEl)
 *    – Wires up the mousedown/mousemove/mouseup logic for dragging “noteEl.”
 *    – Exactly the same as before, except we removed “template‐hiding” concerns.
 * ──────────────────────────────────────────────────────────────────────────────
 */
function attachDragHandlers(noteEl) {
  const handle = noteEl.querySelector('.note-handle');

  handle.addEventListener('mousedown', (e) => {
    e.preventDefault();
    currentNote = noteEl;
    isDragging = true;

    // Bump z-index so this note floats on top
    noteEl.style.zIndex = ++zIndexCounter;

    offsetX = e.clientX - noteEl.offsetLeft;
    offsetY = e.clientY - noteEl.offsetTop;
    handle.style.opacity = '0.7';
  });
}

/**
 * ──────────────────────────────────────────────────────────────────────────────
 * 4. Global mousemove & mouseup (unchanged logic to move / stop moving a note)
 * ──────────────────────────────────────────────────────────────────────────────
 */
document.addEventListener('mousemove', (e) => {
  if (!isDragging || !currentNote) return;
  const newLeft = e.clientX - offsetX;
  const newTop  = e.clientY - offsetY;
  currentNote.style.left = `${newLeft}px`;
  currentNote.style.top  = `${newTop}px`;
});

document.addEventListener('mouseup', () => {
  if (!isDragging || !currentNote) return;
  isDragging = false;
  const handle = currentNote.querySelector('.note-handle');
  if (handle) handle.style.opacity = '1';
  currentNote = null;
});


/**
 * ──────────────────────────────────────────────────────────────────────────────
 * 5. updateNoteStyles(noteEl)
 *    – Given a single .sticky-note element (noteEl), apply:
 *       • .color-* class based on current colorSelect.value
 *       • On the .note-content child:
 *           – .casual or .detailed class (modeSelect.value)
 *           – .tool-* class (toolSelect.value)
 * ──────────────────────────────────────────────────────────────────────────────
 */
function updateNoteStyles(noteEl) {
  // 5a. Handle color on the note container itself
  //    – First remove any existing color-xxx class
  noteEl.classList.remove('color-yellow', 'color-pink', 'color-green', 'color-blue');
  //    – Then add the currently selected color
  noteEl.classList.add(`color-${colorSelect.value}`);

  // 5b. Handle writing mode & tool on the content area
  const content = noteEl.querySelector('.note-content');
  if (!content) return;

  // Remove any existing mode-xxx class, then add the new mode
  content.classList.remove('casual', 'detailed');
  content.classList.add(modeSelect.value);

  // Remove any existing tool-xxx class, then add the new tool
  content.classList.remove('tool-pencil', 'tool-pen', 'tool-highlighter', 'tool-marker');
  content.classList.add(`tool-${toolSelect.value}`);
}


/**
 * ──────────────────────────────────────────────────────────────────────────────
 * 6. applyStylesToAllNotes()
 *    – Loops through every .sticky-note in #note-container and calls updateNoteStyles().
 * ──────────────────────────────────────────────────────────────────────────────
 */
function applyStylesToAllNotes() {
  const allNotes = noteContainer.querySelectorAll('.sticky-note');
  allNotes.forEach((noteEl) => {
    updateNoteStyles(noteEl);
  });
}

/**
 * ──────────────────────────────────────────────────────────────────────────────
 * 7. createNote()
 *    – Clone the hidden #note-template
 *    – Make it visible, position it, then:
 *       • Append it to #note-container
 *       • Attach drag handlers
 *       • Immediately apply current styles (mode/tool/color)
 * ──────────────────────────────────────────────────────────────────────────────
 */
function createNote() {
  // 7a. Deep‐clone the template
  const newNote = noteTemplate.cloneNode(true);

  // 7b. Remove its ID & make it visible
  newNote.id = '';
  newNote.style.display = 'flex'; // override “display: none;” in CSS

  // 7c. Give it a random-ish position so notes don’t stack exactly
  const x = 20 + Math.random() * 200;
  const y = 20 + Math.random() * 200;
  newNote.style.left = `${x}px`;
  newNote.style.top  = `${y}px`;

  // 7d. Append to container and wire up dragging
  noteContainer.appendChild(newNote);
  attachDragHandlers(newNote);

  // 7e. Immediately apply whatever the current settings are
  updateNoteStyles(newNote);
}


/**
 * ──────────────────────────────────────────────────────────────────────────────
 * 8. Hook up the Settings Panel “change” events
 *    – Whenever the user picks a new mode/tool/color, re‐apply styles to all notes.
 * ──────────────────────────────────────────────────────────────────────────────
 */
modeSelect.addEventListener('change', applyStylesToAllNotes);
toolSelect.addEventListener('change', applyStylesToAllNotes);
colorSelect.addEventListener('change', applyStylesToAllNotes);


/**
 * ──────────────────────────────────────────────────────────────────────────────
 * 9. “Add Note” button & initial setup
 *    – Clicking +Add Note → createNote()
 *    – On page load, immediately spawn the first note
 * ──────────────────────────────────────────────────────────────────────────────
 */
addNoteBtn.addEventListener('click', createNote);
createNote(); // spawn one at startup
