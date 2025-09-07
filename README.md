# URL to QR Code Generator

A simple, modern web tool that converts URLs into QR codes instantly. Built with vanilla HTML, CSS, and JavaScript.

## Features

- ✨ **Instant QR Code Generation** - Convert any URL to QR code in seconds
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 💾 **Download Functionality** - Save QR codes as PNG images
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations
- ✅ **URL Validation** - Ensures only valid URLs are processed
- 🚀 **No Dependencies** - Uses CDN for QR code library, no build process needed

## How to Use

1. **Open the Tool**: Simply open `index.html` in any modern web browser
2. **Enter URL**: Type or paste any valid URL (must start with http:// or https://)
3. **Generate**: Click "Generate QR Code" or press Enter
4. **Download**: Click "Download QR Code" to save the image
5. **Clear**: Use "Clear" button to start over

## Example URLs

The tool includes quick-access buttons for these example URLs:
- https://www.google.com
- https://github.com
- https://www.wikipedia.org

## Technical Details

- **QR Code Library**: Uses [qrcode.js](https://github.com/davidshimjs/qrcode) via CDN
- **Canvas Rendering**: Generates high-quality PNG images
- **Error Correction**: Uses Medium error correction level for reliability
- **File Format**: Downloads as PNG with timestamp in filename

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with Canvas support

## File Structure

```
url-to-qrcode/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Customization

You can easily customize the tool by modifying:

- **QR Code Size**: Change `width` in `qrOptions` object in `script.js`
- **Colors**: Modify the gradient in `styles.css` or QR code colors in `script.js`
- **Styling**: Update CSS variables and classes in `styles.css`

## License

This project is open source and available under the MIT License.
