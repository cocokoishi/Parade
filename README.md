# パレード / PARADE / 游行

平沢進「パレード」のための非公式な HTML 映像作品です。私（cocokoishi）が一文で依頼し、Codex が生成しました。

**这是我（cocokoishi）用一句话让 Codex 生成的《パレード》非官方 HTML MV。**

An unofficial HTML music film for Susumu Hirasawa’s *Parade*. I’m cocokoishi, and I asked Codex to generate it with a single sentence.

**[Parade.html](./Parade.html)** · ファイルをダウンロードしてブラウザで開く / 点击文件页右上角的下载按钮，保存后用浏览器打开 / Download the raw file and open it in a browser

[楽曲を開く · 网易云音乐 · NetEase Cloud Music](https://music.163.com/#/song?id=28872585)

## 日本語

灯の中で金色の蛾が目を覚ます。水没した街の上には、背にもう一つの街を載せた鯨が鎖でつながれている。赤い外套の灯守は最後の電車に乗り、水門を抜け、海底の図書館へと降りていく。

全 8 章、40 の立体舞台、74 カット。人物、建物、水、雲、光、タイトルはすべてコードで描いています。Three.js は HTML に同梱されています。初期表示は日本語です。右上の **JP / EN / 中文** で言語を切り替えられます。

1. **音源と同期** を押し、お手元の M4A や MP3 を選んでください。ファイルを画面にドロップしても再生できます。音の強弱を端末内で 5 ミリ秒ごとに測定し、音声の再生位置に合わせてカメラ、動き、光を決めます。ファイルは送信されません。
2. 公開版の **再生** を押すと NetEase の公式プレーヤーが開きます。再生の可否は配信状況やブラウザによります。外部プレーヤーの時刻は取得できません。曲の冒頭で **音源 → 映像をゼロに戻す** を押し、必要なら 0.25 秒ずつ調整してください。
3. **チャプター** で場面を選べます。**上映設定** の初期画質は **シネマ** です。**等倍** はディスプレイの解像度に合わせ、**4K** では最大 3840 × 2160 で描画します。激しい動きが苦手な場合は **動きを抑える** を選んでください。

## 中文

灯里醒来一只金蛾。洪水淹没了铁道，鲸背上还有一座亮着灯的城。守灯人沿着锚链出发，穿过海底书库、盐原的夜行队伍和铸炉，去找束缚鲸的最后一把锁。

全片 8 章、40 个三维场景、74 个镜头。下载 `Parade.html` 后直接用浏览器打开，默认日语，右上角可切换中文或英文。Three.js 已内置，模型、材质、特效和封面均由代码生成。

- **自动同步**　点击「选择音频同步」，或直接拖入自己持有的 M4A、MP3。浏览器每 5 毫秒测量一次声音强弱。镜头、角色和灯光按音频播放位置求值，暂停、跳转和循环共用同一时钟。文件只在本机处理。
- **联网播放**　公开版的「播放」会打开网易云音乐官方组件。能否播放取决于服务与浏览器。网页读不到组件内部进度，听到开头时请在「音源」中点击「画面归零」，可按 ±0.25 秒微调画面。
- **逐镜观看**　按 C 打开章节，按左右方括号切换镜头。默认「影院」画质会使用高精度阴影，并在支持的 GPU 上开启多重采样。「原生」按屏幕物理分辨率渲染，「4K」最高 3840 × 2160。播放与暂停使用相同画质。片中有快速推拉与旋转，按 R 可减弱动效。

## English

A golden moth wakes inside a lantern. Over the flooded railway, a captive whale carries a second city on its back. The keeper takes the last tram, follows the chain below the water and crosses a salt plain in the company of walking masks.

The film spans eight chapters, 40 sets and 74 shots. Download `Parade.html`, open it in a browser and select **EN** in the top right. The file includes Three.js and all the code for the scenery, cast, lighting and titles.

- **Sync a file** opens a recording on your device. You can also drop an M4A or MP3 into the window. The film measures the dynamics every 5 ms, then uses the audio position to drive cuts, poses and lighting. The file stays on your device.
- **Play** in the public copy opens the official NetEase player. Availability depends on the service and browser. Its clock is independent. Use **Audio → Reset visuals** at the start of the track, then adjust in 0.25-second steps if needed.
- **Chapters** jumps to a scene. **Playback settings** shows the renderer and current dimensions. **Cinema** is the default. It renders at 2560 × 1440 or higher on a 16:9 screen with multisampling where available. **Native** matches the display up to 4K. **4K** renders up to 3840 × 2160. Playback keeps the selected quality. The film includes fast camera movements and spins. Use **Reduce motion** for a gentler view.

## チャプター / 章节 / Chapters

| Time | 日本語 | 中文 | English |
| --- | --- | --- | --- |
| 00:00.00 | 灯守 | 守灯人 | The keeper |
| 00:20.73 | 水没線 | 沉没线 | The drowned line |
| 01:18.33 | 海の底 | 海底之城 | The lower city |
| 02:18.33 | 百鬼の列 | 夜行 | Night procession |
| 03:07.53 | 息継ぎ | 换气 | One breath |
| 03:27.93 | 鎖の塔 | 锚塔 | The mooring |
| 04:25.53 | 離水 | 离水 | Liftoff |
| 05:13.53 | 帰路 | 归途 | Homecoming |

## 操作 / 快捷键 / Controls

| Key | 日本語 | 中文 | English |
| --- | --- | --- | --- |
| Space | 再生・一時停止 | 播放或暂停 | Play or pause |
| ← / → | 5 秒移動 | 前后跳转 5 秒 | Seek 5 seconds |
| [ / ] | 前後のカット | 上一镜或下一镜 | Previous or next shot |
| C | チャプター | 章节 | Chapters |
| F | 全画面 | 全屏 | Full screen |
| M | 消音・音源 | 静音或打开音源 | Mute local audio or open the widget |
| R | 動きを抑える | 切换减弱动效 | Toggle reduced motion |
| Home | タイトルに戻る | 回到封面 | Return to the title |

## 仕組み / 实现 / Inside the film

[The edit list](cinema/score.js) follows a 344.067-second recording. Its rhythmic grid begins at 1.5324 seconds and advances every 0.60 seconds. [The analysis](cinema/analysis.mjs) measures five frequency bands, low and broadband attacks, and overall energy. [The playback clock](cinema/clock.js) interpolates all eight channels at the current media position. A different edit or leading silence can shift the intended cues.

[The player](src/player.js) reads the audio position before submitting each frame. [The projection controller](src/projection.js) keeps at most one frame in flight per renderer and discards superseded seeks. When a frame takes too long, the next one uses the current audio time. The 5 ms interval describes the sound measurements. The browser, display, audio hardware and rendering time still affect what you see and hear.

The [sets](cinema/acts) share a [traveller](cinema/traveller.js), [lantern](cinema/relic.js) and [whale](cinema/leviathan.js). [Three.js r180](https://github.com/mrdoob/three/tree/r180) draws them through perspective cameras with a depth buffer. [The WebGL renderer](cinema/projector.js) uses [procedural surface shaders](cinema/surface.js), [volumetric clouds](cinema/atmosphere.js), [reflections](cinema/tides.js), cast shadows, [volumetric light, depth of field and glow](cinema/lens.js). Light shafts are integrated between the lens and the nearest surface, sampling occlusion in the light’s shadow map. The Cinema and 4K settings use shadow maps up to 4096 × 4096 and render at the selected size throughout a shot. A dedicated OffscreenCanvas worker uses the GPU with high-performance preference and prepares the next set in advance. A [software rasterizer](cinema/raster.js) projects the same geometry only if WebGL 2 is unavailable. The Three.js MIT license is included in the JavaScript and HTML builds.

## 制作 / 本地构建 / Local builds

**音源は含まれません。仓库不含音频或预分析数据。No recording or measured audio data is included in Git.**

The checked-in HTML is ready to open. To change the film, install Node.js, npm and Python 3. FFmpeg is needed for local conversion and pre-analysis. The original recording is left untouched.

| Command | Output |
| --- | --- |
| `npm ci` | Install the pinned development dependencies |
| `npm run build` | Compile `cinema/projector.js` and refresh `src/theatre.js`, `Parade.html` and `dist/Parade.html` |
| `./tools/prepare-audio.sh "/path/to/your.m4a"` | Create `local/parade.mp3` at 320 kbps stereo and measure the recording in `local/response.js` |
| `npm run private` | Build `local/Parade.local.html` for private offline playback with audio and analysis |
| `python3 tools/check-repo.py --history` | Scan the Git index and reachable commits for recordings, binary files and embedded media |

On the local filesystem or localhost, `index.html` looks for the optional files in `local/`. The public single-file viewer lets you select a recording. Keep recordings, conversions, analysis data and private HTML out of Git. The `local/` and `dist/` directories are ignored.

### Tests

After `npm run build`, run `npm test` with Chromium installed. Set `CHROMIUM` if the executable is outside `/usr/bin/chromium`. The Linux tests use headless Mesa. Set `PARADE_GL=swiftshader` to use SwiftShader instead. Tests check WebGL readback, software 3D, the controls, the edit list and audio analysis. An offline page stands in for the music widget. Private checks run when the corresponding local files exist. Use `FULL=1 node tests/timing.cjs` to compare frame submissions with the browser audio clock for a complete local playback.
