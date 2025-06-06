// ───────────────────────────────────────────────────────────────────────────────
// script.js (for Option 2: contenteditable + <mark> highlighting)
// Each note locks in its mode/tool/color at creation time. If tool == 'highlighter',
// we wrap everything in <mark> and keep it highlighted as the user types.
// ───────────────────────────────────────────────────────────────────────────────


// 1. Grab references to DOM elements
// ───────────────────────────────────────────────────────────────────────────────
const addNoteBtn    = document.getElementById('add-note-btn');
const noteTemplate  = document.getElementById('note-template');
const noteContainer = document.getElementById('note-container');

const modeSelect   = document.getElementById('mode-select');
const toolSelect   = document.getElementById('tool-select');
const colorSelect  = document.getElementById('color-select');


// 2. Drag-and-drop state (same as before)
// ───────────────────────────────────────────────────────────────────────────────
let currentNote   = null;
let offsetX       = 0;
let offsetY       = 0;
let isDragging    = false;
let zIndexCounter = 1;


// 3. attachDragHandlers(noteEl)
// ───────────────────────────────────────────────────────────────────────────────
// Wires up mousedown/mousemove/mouseup for each sticky note so it can be dragged
function attachDragHandlers(noteEl) {
  const handle = noteEl.querySelector('.note-handle');

  handle.addEventListener('mousedown', (e) => {
    e.preventDefault();
    currentNote = noteEl;
    isDragging = true;

    // Bring this note to the front
    noteEl.style.zIndex = ++zIndexCounter;

    offsetX = e.clientX - noteEl.offsetLeft;
    offsetY = e.clientY - noteEl.offsetTop;
    handle.style.opacity = '0.7';
  });
}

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


// 4. placeCaretAtEnd(el)
// ───────────────────────────────────────────────────────────────────────────────
// Utility function to move the text cursor (caret) to the end of a contenteditable div
function placeCaretAtEnd(el) {
  el.focus();
  if (typeof window.getSelection !== 'undefined' 
      && typeof document.createRange !== 'undefined') {
    const range = document.createRange();
    range.selectNodeContents(el);
    range.collapse(false);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }
}


// 5. applyInitialStyles(noteEl, mode, tool, color)
// ───────────────────────────────────────────────────────────────────────────────
// Called exactly once—right after we create a new note. We “lock in” mode, tool, color.
function applyInitialStyles(noteEl, mode, tool, color) {
  // 5a. Set the note’s background color class (one of .color-yellow, .color-pink, etc.)
  noteEl.classList.add(`color-${color}`);

  // 5b. Grab the contenteditable div inside this note
  const content = noteEl.querySelector('.note-content');
  if (!content) return;

  // 5c. Writing mode: 'casual' or 'detailed'
  content.classList.add(mode);

  // 5d. Tool: 'tool-pencil', 'tool-pen', 'tool-highlighter', 'tool-marker'
  content.classList.add(`tool-${tool}`);

  // 5e. If the chosen tool is “highlighter,” wrap everything in <mark> and
  //     add an input listener so all newly typed text stays highlighted.
  if (tool === 'highlighter') {
    // Initially wrap whatever (possibly empty) text is there:
    // If content is empty, innerText = "" → we still inject an empty <mark></mark>.
    const textSoFar = content.innerText || '';
    content.innerHTML = `<mark>${textSoFar}</mark>`;

    // Add an input event so that as the user types, we keep everything inside <mark>
    content.addEventListener('input', () => {
      // Grab the current plain text:
      const plain = content.innerText || '';
      // Re‐wrap it inside <mark>:
      content.innerHTML = `<mark>${plain}</mark>`;
      // Place caret back at end so typing is continuous:
      placeCaretAtEnd(content);
    });
  }
}


// 6. createNote()
// ───────────────────────────────────────────────────────────────────────────────
// Called whenever the “+ Add Note” button is clicked. Reads the current selects,
// clones the template, places it on screen, attaches drag handlers, and locks in
// the mode/tool/color that were active at creation time.
function createNote() {
  // 6a. Read current settings from the three <select> elements
  const chosenMode  = modeSelect.value;   // 'casual' or 'detailed'
  const chosenTool  = toolSelect.value;   // 'pencil', 'pen', 'highlighter', 'marker'
  const chosenColor = colorSelect.value;  // 'yellow', 'pink', 'green', 'blue'

  // 6b. Deep‐clone the hidden template node
  const newNote = noteTemplate.cloneNode(true);

  // 6c. Remove the id (so we don’t have duplicates) & make it visible
  newNote.id = '';                
  newNote.style.display = 'flex'; // override the CSS “display: none;”

  // 6d. Give it a somewhat random position, so notes don’t all stack exactly
  const x = 20 + Math.random() * 200;
  const y = 20 + Math.random() * 200;
  newNote.style.left = `${x}px`;
  newNote.style.top  = `${y}px`;

  // 6e. Append to the container, then wire up dragging
  noteContainer.appendChild(newNote);
  attachDragHandlers(newNote);

  // 6f. Finally, lock in the chosen mode/tool/color—and handle “highlighter” logic if needed
  applyInitialStyles(newNote, chosenMode, chosenTool, chosenColor);
}


// 7. Wire up “+ Add Note” and create the first note on page load
// ───────────────────────────────────────────────────────────────────────────────
addNoteBtn.addEventListener('click', createNote);
createNote(); // create an initial note right away
