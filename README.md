# パレード / PARADE / 游行

平沢進「パレード」のための非公式な HTML 映像作品です。私（cocokoishi）が一文で依頼し、Codex が生成しました。

**这是我（cocokoishi）用一句话让 Codex 生成的《パレード》非官方 HTML MV。**

An unofficial HTML music film for Susumu Hirasawa’s *Parade*. I’m cocokoishi, and I asked Codex to generate it with a single sentence.

[楽曲を開く · 网易云音乐 · NetEase Cloud Music](https://music.163.com/#/song?id=28872585)

**[Parade.html](./Parade.html)** · 右上のダウンロードボタンで保存 / 点击文件页右上角的下载按钮 / Download the raw file and open it in a browser

## 日本語

赤い太陽がまばたきすると、テレビや時計の頭を持つ人々が歩き出す。街は時計の文字盤になり、鯉は空を泳ぎ、四枚の機械の翅が開く。最後に残るのは、一人の行進者と小さな光点。

1. `Parade.html` を保存して開くか、リポジトリを展開して `index.html` を開きます。右上の **JP / EN / 中文** で言語を変更できます。初期表示は日本語です。
2. **再生** を押します。音源がない場合は NetEase の公式埋め込みプレーヤーが開きます。音が出ないときは **音源** からプレーヤーを操作してください。配信状況やブラウザの設定によっては再生できない場合があります。
3. 正確に同期させるには **音源 → 音声ファイルを選択** から、お手元の音源を読み込みます。ファイルを画面にドロップすることもできます。音声は端末内で再生され、アップロードされません。

外部プレーヤーと映像の再生位置は独立しています。曲の冒頭で **映像をゼロに戻す** を押し、必要なら 0.25 秒ずつ調整できます。回転や急なズームを控えたいときは、上映前に **上映設定 → 動きを抑える** を選んでください。OS の視差効果を減らす設定にも対応しています。

## 中文

单独下载 `Parade.html`，或解压整个仓库并打开 `index.html`。右上角可切换到中文。封面、镜头、字体图形和动画用原生 JavaScript、Canvas 2D、SVG 与 CSS 绘制。无需安装前端依赖、图片素材或独立显卡。

- **联网播放**　点击播放后，如未找到本地音源，网页会打开网易云音乐官方播放器。若浏览器阻止自动播放，请在「音源」内点击官方播放器。可播放范围由平台决定。
- **对时**　网易云组件独立控制音乐。听到开头时点击「画面归零」，也可用 ±0.25 秒微调。进度条控制画面。切换到本地音源后，暂停、跳转、循环都跟随音频。
- **本地播放**　从「音源」选择自己持有的 M4A 或 MP3，也可以直接拖进页面。文件只在当前设备使用。没有音乐也能选择「仅看画面」。
- **动效**　影片有快速推进、旋转和密集图案。在「播放设置」中开启「减弱动效」可放缓运动、减少镜头旋转。系统已开启减少动态效果时，页面默认采用此模式。

## English

Save `Parade.html` on its own, or extract the repository and open `index.html`. Choose **EN**. The film runs in plain JavaScript and Canvas 2D with an SVG title. It needs no build step or dedicated GPU.

- **Play** opens the official NetEase widget when no local copy is available. Playback depends on the service and browser. If music does not start, use the widget under **Audio**. It has its own clock. Select **Reset visuals** at the start of the track or nudge the film by 0.25 seconds.
- For synchronized playback, choose a recording you have under **Audio**, or drag it onto the film. The file stays on your device. **Visuals only** runs the film without music.
- For less camera movement, select **Playback settings → Reduce motion**. This also follows the system’s reduced-motion preference.

## 操作 / 快捷键 / Controls

| キー / Key | 日本語 | 中文 | English |
| --- | --- | --- | --- |
| Space | 再生・一時停止 | 播放或暂停 | Play or pause |
| ← / → | 5 秒移動 | 前后跳转 5 秒 | Seek 5 seconds |
| F | 全画面 | 全屏 | Full screen |
| M | 消音・音源 | 静音或打开音源 | Mute local audio or open the widget |
| R | 動きを抑える | 切换减弱动效 | Toggle reduced motion |
| Home | タイトルに戻る | 回到封面 | Return to the title |

## 制作 / 本地构建 / Local builds

The 38 shots in [src/reel.js](src/reel.js) follow the 344.067-second recording. The first vocal pulse lands at 1.53 seconds. A beat lasts 0.60 seconds. Local playback uses the audio element’s clock on every frame, so seeking lands on the corresponding pose. Other editions may have different leading silence.

The repository contains **no audio**. The optional commands below run locally. FFmpeg converts a copy to 320 kbps stereo MP3, leaving the source untouched. Python 3 can pack the code into one HTML file.

| Command | Output |
| --- | --- |
| `python3 tools/pack.py` | `dist/Parade.html` · 音源なし / 联网单文件，无音频 / No recording |
| `python3 tools/pack.py --standalone` | Refresh `Parade.html` in the repository without audio |
| `./tools/prepare-audio.sh "/path/to/your.m4a"` | `local/parade.mp3` · ローカル音源 / 本地音源 / Local audio |
| `python3 tools/pack.py --with-audio` | `local/Parade.local.html` · 個人用 / 私人离线版，含音频 / Private offline copy with audio |
| `python3 tools/check-repo.py --history` | Check the Git index and reachable commits for recordings and embedded media |

When served locally or opened as a file, `index.html` tries `local/parade.mp3`. The public build starts with the NetEase option. Both builds accept a local recording. Keep the original, converted audio and private HTML out of Git. The `local/` and `dist/` directories are ignored.

Optional browser checks use `playwright-core` and Chromium. Build the public HTML first. The player test substitutes an offline page for the external widget. Set `CHROMIUM` to your browser executable if necessary.

```sh
node tests/frames.cjs
node tests/player.cjs
```
