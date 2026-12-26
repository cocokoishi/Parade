# パレード / PARADE / 游行

平沢進「パレード」のための非公式な HTML 映像作品です。私（cocokoishi）が一文で依頼し、Codex が生成しました。

**这是我（cocokoishi）用一句话让 Codex 生成的《パレード》非官方 HTML MV。**

An unofficial HTML music film for Susumu Hirasawa’s *Parade*. I’m cocokoishi, and I asked Codex to generate it with a single sentence.

**[Parade.html](./Parade.html)** · ファイル右上のダウンロードボタンで保存 / 点击文件页右上角的下载按钮 / Download the raw file and open it in a browser

[楽曲を開く · 网易云音乐 · NetEase Cloud Music](https://music.163.com/#/song?id=28872585)

## 日本語

機械の眼の奥で、ブラウン管の街が目を覚ます。行進する人形たちの頭上を錦鯉が泳ぎ、時計の歯車が星の軌道に変わる。最後の一人は、誰もいなくなった高架橋を渡る。

1. `Parade.html` を保存してブラウザで開きます。リポジトリを展開した場合は `index.html` でも再生できます。初期表示は日本語です。右上の **JP / EN / 中文** から切り替えられます。
2. **音源と同期** を押して、お手元の M4A や MP3 を選択します。画面にドロップしても再生できます。端末内で音楽の強弱を 5 ミリ秒ごとに解析し、再生位置に合わせてカメラや人形を動かします。音声は送信されません。
3. 音源を選ばずに **再生** を押すと NetEase の公式プレーヤーが開きます。再生できる曲は配信状況によって異なります。外部プレーヤーの再生時刻は取得できないため、曲の冒頭で **映像をゼロに戻す** を押し、必要なら 0.25 秒ずつ調整してください。

Three.js と WebGL 2 を使った全 38 カットの映像です。外部の画像、動画、3D モデルは使用していません。**上映設定** で描画方式を確認できます。WebGL 2 が利用できないときは版画モードに切り替わります。回転や急なズームを控えたい場合は **動きを抑える** を選んでください。

## 中文

下载 `Parade.html`，用浏览器打开即可。也可以解压整个仓库，打开 `index.html`。默认日语，右上角可切换到中文或英文。

- **自动同步**　点击封面的「选择音频同步」，或拖入自己持有的 M4A、MP3。浏览器在本机每 5 毫秒分析一次声音，从音频当前播放位置计算镜头、步伐、翅膀和灯光。暂停、跳转、循环共用音频时钟。文件不会上传。
- **联网播放**　没有本地音源时，点击「播放」会打开网易云音乐官方组件。能否播放取决于服务和浏览器。网页读不到组件内部的播放进度，请在「音源」中控制音乐，听到开头时点击「画面归零」，需要时可按 ±0.25 秒微调画面。
- **画面**　Three.js 已内置。全片共 17 组立体场景、38 个镜头，模型、材质、光效和封面均由代码绘制。可在「播放设置」查看渲染模式。浏览器无法创建 WebGL 2 上下文时会切到二维版画模式。影片有旋转和快速推进，按 R 或开启「减弱动效」可放缓镜头。

## English

Download `Parade.html` and open it in a browser, or extract the repository and open `index.html`. Choose **EN** at the top right. Three.js is included. No installation is needed to watch.

- **Sync a file** opens a local recording. You can also drop a file onto the page. The browser measures the sound every 5 ms and poses each shot from the playback position. Pause, seek and repeat share the audio clock. The recording stays on your device.
- **Play** opens the official NetEase widget when no recording is selected. Availability depends on the service and browser. The widget has a separate clock. Use **Audio → Reset visuals** at the start of the track, then nudge the film in 0.25-second steps if needed.
- **Playback settings** shows the active renderer. WebGL 2 runs 38 shots across 17 procedural sets. Browsers without WebGL 2 use the Canvas 2D print edition. For less camera movement, select **Reduce motion**. The player also respects the system preference.

## 操作 / 快捷键 / Controls

| キー / Key | 日本語 | 中文 | English |
| --- | --- | --- | --- |
| Space | 再生・一時停止 | 播放或暂停 | Play or pause |
| ← / → | 5 秒移動 | 前后跳转 5 秒 | Seek 5 seconds |
| F | 全画面 | 全屏 | Full screen |
| M | 消音・音源 | 静音或打开音源 | Mute local audio or open the widget |
| R | 動きを抑える | 切换减弱动效 | Toggle reduced motion |
| Home | タイトルに戻る | 回到封面 | Return to the title |

## 仕組み / 实现 / Inside the film

[The edit list](cinema/film.js) follows the 344.067-second recording. Its rhythmic grid starts at 1.5324 seconds and advances every 0.60 seconds. [The audio analysis](cinema/analysis.mjs) measures five frequency bands, bass attacks, broadband attacks and overall energy. [The playback clock](cinema/clock.js) interpolates these eight channels at the current media position. Another release with different leading silence or edits may need a matching recording.

[The player](src/player.js) samples the audio element again each time it draws. Dropped frames skip straight to the current pose. The 5 ms analysis interval describes the sound measurements. The browser, display and audio device still determine when a frame is seen or heard.

[Three.js r180](https://github.com/mrdoob/three/tree/r180) draws the scene through a perspective camera and a depth buffer. The [puppets](cinema/rig.js) have articulated legs, the [carp](cinema/sea.js) flex along a curved body, and the [wings](cinema/elytra.js) pivot on individual hinges. [GLSL shaders](cinema/light.js) provide metal reflections, atmospheric depth and bloom. The [poster](src/cover.js) combines a live 3D lens with ink plates and hand-drawn SVG lettering. The Three.js MIT license is included in both JavaScript and HTML builds.

## 制作 / 本地构建 / Local builds

**音源は含まれません。仓库不含音频或预分析数据。No recording or measured audio data is included in Git.**

The checked-in HTML is ready to open. To change the 3D film, install Node.js, npm and Python 3. FFmpeg is needed only for local conversion and pre-analysis. The original recording is left untouched.

| Command | Output |
| --- | --- |
| `npm ci` | Install the pinned development dependencies |
| `npm run build` | Compile `cinema/film.js` into `src/theatre.js` and refresh the audio-free `Parade.html` and `dist/Parade.html` |
| `./tools/prepare-audio.sh "/path/to/your.m4a"` | Create `local/parade.mp3` at 320 kbps stereo and `local/response.js` with the eight measured channels |
| `npm run private` | Build `local/Parade.local.html` for private offline playback with local audio and analysis |
| `python3 tools/check-repo.py --history` | Scan the Git index and reachable commits for recordings, binary files and embedded media |

On a local filesystem or localhost, `index.html` looks for the optional files in `local/`. The public single-file viewer prompts for a recording instead. Keep source recordings, converted audio, analysis data and private HTML out of Git. The `local/` and `dist/` directories are ignored.

### Tests

After `npm run build`, run `npm test` with Chromium installed. Set `CHROMIUM` if the browser is outside `/usr/bin/chromium`. The tests render WebGL 2 frames with SwiftShader, exercise the print edition and intercept the external widget with an offline test page. Private checks run when the corresponding local files exist. Use `FULL=1 node tests/timing.cjs` to play through the local copy and compare frame timestamps with the browser audio clock.
