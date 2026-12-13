# HTML-video-player

**[>>>>>DEMO<<<<<](https://taurbalaur.github.io/HTML-video-player/)**

## How to use
Include this in the `<head>` section of your HTML file:
```html
	<script defer src="https://taurbalaur.github.io/HTML-video-player/video-player.min.js"></script>
```
or in your JS file:
```js
	import 'https://taurbalaur.github.io/HTML-video-player/video-player.min.js';
```

> [!NOTE]
> The `video-player` element doesn't have the attributes, properties nor events of the classic video element, because I wanted to keep it as lightweight as possible. May add them if enough people request them.

> [!NOTE]
> If you want to report a bug, request a feature, etc., create an issue with the appropriate label. For bugs specify your OS, browser and describe the problem, attach a screenshot if it's the case.
For features and improvements tell my why you want them.

## Shortcuts (when the video is selected/currently active)
- <kbd>Space</kbd> - plays/pauses the video
- <kbd>M</kbd> - mutes/unmutes video
- <kbd>C</kbd> - opens subtitles menu
- <kbd>S</kbd> - opens settings menu
- <kbd>F</kbd> - enter/exit fullscreen
- <kbd>Esc</kbd> - exit fullscreen
- <kbd>&#8593; ArrowUp</kbd> - increase the volume by 5
- <kbd>&#8595; ArrowDown</kbd> - decrease the volume by 5
- <kbd>&#8592; ArrowLeft</kbd> - go back 5 seconds
- <kbd>&#8594; ArrowRight</kbd> - go forward 5 seconds

> [!NOTE]
> - The subtitles and settings menus trap focus (pressing <kbd>Tab</kbd> when the last element is focused, the focus goes to the menu's first element; pressing <kbd>Shift</kbd>+<kbd>Tab</kbd> when the first element is focused, the focus goes to the menu's last element).
> - You can use <kbd>&#8593; ArrowUp</kbd> / <kbd>&#8595; ArrowDown</kbd> to navigate list menus (pressing <kbd>&#8595; ArrowDown</kbd> when the last element of the list is focused, the focus goes to the first element of the list; pressing <kbd>&#8593; ArrowUp</kbd> when the first element of the list is focused, the focus goes to the last element of the list).
> - To close the menus press <kbd>Esc</kbd>.

## CSS variables
- `--vp-error-background` - changes the - background of the error card (`background` property syntax). Default: `black`;
- `--vp-error-color` - changes the text color of the error card (`color` property syntax). Default: `white`;
- `--vp-error` - changes the error text (`content` property syntax). Default: `"Failed to load video"`;
