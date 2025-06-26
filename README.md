# Cozy Sticky Notes

A delightful web-based sticky notes application with drag-and-drop functionality, multiple writing modes, and customizable tools and colors.

## Features

- **Drag-and-drop sticky notes** with smooth movement
- **Multiple writing modes**: Casual (centered, larger text) and Detailed (left-aligned, smaller text)
- **Four writing tools**: 
  - Pencil (gray, italic)
  - Pen (black, normal)
  - Marker (bold)
  - Highlighter (yellow background)
- **Four note colors**: Yellow, Pink, Green, Blue
- **Contenteditable notes** that preserve formatting
- **Auto-highlighting** for highlighter tool
- **Responsive design** with warm, cozy styling
- **Z-index management** for note layering

## Files

- `index.html` - Main HTML structure with settings panel and note template
- `script.js` - JavaScript functionality for note creation, dragging, and tool application
- `styles.css` - CSS styling for the cozy, pastel-themed interface

## Usage

1. Open `index.html` in a web browser
2. Configure your preferred settings in the top panel:
   - **Writing Mode**: Choose between "Casual" or "Detailed"
   - **Tool**: Select from Pencil, Pen, Highlighter, or Marker
   - **Note Color**: Pick from Yellow, Pink, Green, or Blue
3. Click the **"+ Add Note"** button to create a new sticky note
4. Click and drag the 📝 handle to move notes around
5. Click inside any note to start typing
6. Notes automatically apply the selected mode, tool, and color at creation time

## Technical Details

- Uses **contenteditable divs** for rich text editing
- Implements **custom drag-and-drop** without external libraries
- **CSS Grid and Flexbox** for responsive layout
- **Custom scrollbar styling** for better UX
- **Placeholder text support** for empty notes
- **Automatic caret positioning** for seamless typing

## Browser Compatibility

- Modern browsers with ES6+ support
- Requires contenteditable support
- CSS Grid and Flexbox support recommended

## Author

Built with vanilla HTML, CSS, and JavaScript for simplicity and performance.

## License

Free to use and modify. 