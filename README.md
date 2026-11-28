# Colour Clock

Colour Clock is a small static web app built with HTML, CSS, and vanilla JavaScript. It was initially created in 2011 to show that JavaScript can produce the same effect as the original Flash clock without Flash. It converts the current time into a hexadecimal color and updates the page background every second.

## How It Works

Each second, `app.parseTime()` reads the local hours, minutes, and seconds from `Date`. It maps each unit to an 8-bit RGB channel using `app.toHexByte`:

- **Red**: `Math.round((hours / 24) * 255)`
- **Green**: `Math.round((minutes / 60) * 255)`
- **Blue**: `Math.round((seconds / 60) * 255)`

Each channel converts to a two-digit lowercase hexadecimal string. The three channels combine into a six-character hex code applied as a radial gradient background on `<body>`.

Users can switch between the formatted time (`HH:MM:SS`) and the six-digit hex value using the two toggle buttons.

## Project Structure

- `index.html`: Document markup and inlined CSS.
- `js/app.js`: Clock logic, color calculation, and view toggling.
- `.htaccess`: Apache compression, cache headers, and security headers.
- `robots.txt`: Crawler rules allowing indexing.
- `LICENSE`: MIT License text.

## Running Locally

Open `index.html` directly in a browser, or serve the directory with any static web server:

```bash
python3 -m http.server 8000
```

## Credits

Inspired by [thecolourclock.co.uk](http://thecolourclock.co.uk/), built without Flash.

Source code on [GitHub](https://github.com/polent/Color).

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
