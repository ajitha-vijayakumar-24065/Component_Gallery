# Media Components

Detailed reference for all Lyte media components.

**Source path**: `ui-components/components/`

---

## Table of Contents

1. [lyte-video](#lyte-video)
2. [lyte-audio-recorder](#lyte-audio-recorder)
3. [lyte-voicenote](#lyte-voicenote)
4. [lyte-image-player](#lyte-image-player)
5. [lyte-carousel](#lyte-carousel)
6. [lyte-colorbox](#lyte-colorbox)
7. [lyte-pip](#lyte-pip)
8. [lyte-avatar-navigator](#lyte-avatar-navigator)

---

## lyte-video

Full-featured video player with chapters, subtitles, quality selection, picture-in-picture, mini-mode, and playback speed.

**File**: `lyte-video.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropSrc` | string | — | Video source URL |
| `ltPropPoster` | string | — | Poster image URL |
| `ltPropAutoplay` | boolean | `false` | Auto-play on load |
| `ltPropLoop` | boolean | `false` | Loop playback |
| `ltPropMuted` | boolean | `false` | Muted by default |
| `ltPropControls` | boolean | `true` | Show controls |
| `ltPropChapters` | array | `[]` | Chapter markers |
| `ltPropSubtitles` | array | `[]` | Subtitle tracks |
| `ltPropQualities` | array | `[]` | Quality options |
| `ltPropPlaybackRates` | array | `[0.5, 1, 1.5, 2]` | Playback speed options |
| `ltPropPip` | boolean | `true` | Enable picture-in-picture |
| `ltPropMiniMode` | boolean | `false` | Enable mini player |
| `ltPropWidth` | string | — | Player width |
| `ltPropHeight` | string | — | Player height |

### Usage Example

```html
<lyte-video lt-prop-src="/videos/intro.mp4" lt-prop-poster="/images/poster.jpg"
    lt-prop-controls="true" lt-prop-pip="true"
    lt-prop-subtitles="{{subtitles}}" lt-prop-chapters="{{chapters}}"
    on-play="{{action('onPlay')}}" on-pause="{{action('onPause')}}">
</lyte-video>
```

---

## lyte-audio-recorder

Records audio with waveform visualization, playback controls, and time limit support.

**File**: `lyte-audio-recorder.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropMaxDuration` | number | — | Max recording duration in seconds |
| `ltPropShowWaveform` | boolean | `true` | Show audio waveform |
| `ltPropFormat` | string | `"wav"` | Output format |
| `ltPropAutoPlay` | boolean | `false` | Auto-play after recording |

### Usage Example

```html
<lyte-audio-recorder lt-prop-max-duration="60" lt-prop-show-waveform="true"
    on-recording-complete="{{action('onRecorded')}}">
</lyte-audio-recorder>
```

---

## lyte-voicenote

Audio player with playback controls, progress bar, volume popover, playback rate, and prefetch support.

**File**: `lyte-voicenote.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropSrc` | string | — | Audio source URL |
| `ltPropPlaybackRate` | number | `1` | Playback speed |
| `ltPropVolume` | number | `1` | Volume (0-1) |
| `ltPropPrefetch` | boolean | `false` | Prefetch audio data |
| `ltPropShowPlaybackRate` | boolean | `true` | Show rate controls |

### Usage Example

```html
<lyte-voicenote lt-prop-src="/audio/message.mp3" lt-prop-show-playback-rate="true"
    on-play="{{action('onPlay')}}" on-ended="{{action('onEnded')}}">
</lyte-voicenote>
```

---

## lyte-image-player

Image slideshow player with playback controls, timeline slider, fullscreen, and autoplay.

**File**: `lyte-image-player.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropData` | array | `[]` | Image URLs array |
| `ltPropAutoPlay` | boolean | `false` | Auto-play slideshow |
| `ltPropDuration` | number | `3000` | Slide duration in ms |
| `ltPropFullscreen` | boolean | `true` | Enable fullscreen |
| `ltPropActiveIndex` | number | `0` | Current image index |

### Usage Example

```html
<lyte-image-player lt-prop-data="{{imageUrls}}" lt-prop-auto-play="true"
    lt-prop-duration="5000" lt-prop-fullscreen="true">
</lyte-image-player>
```

---

## lyte-carousel

Carousel/slider with auto-play, slide/fade effects, indicators, and keyboard arrow navigation.

**File**: `lyte-carousel.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropAutoPlay` | boolean | `false` | Enable auto-play |
| `ltPropEffect` | string | `"slide"` | Effect: slide, fade |
| `ltPropActiveIndex` | number | `0` | Current slide index |
| `ltPropAutoPlayDuration` | number | `3000` | Auto-play interval (ms) |
| `ltPropAutoPlayPause` | boolean | `false` | Pause on hover |
| `ltPropData` | array | `[]` | Slide data |
| `ltPropOrientation` | string | `"horizontal"` | Orientation: horizontal, vertical |
| `ltPropAria` | boolean | `true` | Enable ARIA |
| `ltPropMoreRecords` | boolean | `false` | Load more on reaching end |

### Methods (Callbacks)

- `onBeforePrev`, `onBeforeNext` — Before slide navigation (return false to prevent)
- `onAfterPrev`, `onAfterNext` — After slide navigation

### Utilities

- `moveSlideByIndex(index)` — Jump to specific slide
- `reset()` — Reset to first slide
- `getActiveSlideIndex()` — Get current slide index

### Usage Example

```html
<lyte-carousel lt-prop-auto-play="true" lt-prop-auto-play-duration="4000"
    lt-prop-effect="fade" lt-prop-auto-play-pause="true">
    <lyte-carousel-item>
        <img src="/images/slide1.jpg" alt="Slide 1">
    </lyte-carousel-item>
    <lyte-carousel-item>
        <img src="/images/slide2.jpg" alt="Slide 2">
    </lyte-carousel-item>
    <lyte-carousel-item>
        <img src="/images/slide3.jpg" alt="Slide 3">
    </lyte-carousel-item>
</lyte-carousel>
```

---

## lyte-colorbox

Image/media lightbox viewer with zoom, navigation, and download capabilities.

**File**: `lyte-colorbox.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropData` | array | `[]` | Media items array |
| `ltPropShow` | boolean | `false` | Show lightbox |
| `ltPropActiveIndex` | number | `0` | Current item index |
| `ltPropZoom` | boolean | `true` | Enable zoom |
| `ltPropDownload` | boolean | `false` | Enable download |
| `ltPropSlideshow` | boolean | `false` | Enable slideshow mode |

### Usage Example

```html
<lyte-colorbox lt-prop-data="{{mediaItems}}" lt-prop-show="{{showLightbox}}"
    lt-prop-zoom="true" lt-prop-download="true"
    on-close="{{action('onLightboxClose')}}">
</lyte-colorbox>
```

---

## lyte-pip

Picture-in-picture floating window with drag, resize, fullscreen, and browser PiP API support.

**File**: `lyte-pip.js`

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropShow` | boolean | `false` | Show PiP window |
| `ltPropDraggable` | boolean | `true` | Enable dragging |
| `ltPropResizable` | boolean | `true` | Enable resizing |
| `ltPropWidth` | string | `"300px"` | Window width |
| `ltPropHeight` | string | `"200px"` | Window height |
| `ltPropPosition` | string | `"bottom-right"` | Initial position |
| `ltPropFullscreen` | boolean | `true` | Allow fullscreen |

### Usage Example

```html
<lyte-pip lt-prop-show="{{showPip}}" lt-prop-position="bottom-right"
    lt-prop-width="400px" lt-prop-height="250px">
    <video src="/videos/meeting.mp4" autoplay></video>
</lyte-pip>
```

---

## lyte-avatar-navigator

Navigable image/avatar carousel with previous/next navigation and selection.

**File**: `lyte-avatar-navigator.js` (also `avatar-navigator/`)

### Key Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `ltPropData` | array | `[]` | Avatar items |
| `ltPropActiveIndex` | number | `0` | Active avatar index |
| `ltPropSize` | string | `"medium"` | Avatar size |
| `ltPropMaxVisible` | number | — | Max visible avatars |

### Usage Example

```html
<lyte-avatar-navigator lt-prop-data="{{avatars}}" lt-prop-max-visible="5"
    on-select="{{action('onAvatarSelect')}}">
</lyte-avatar-navigator>
```
