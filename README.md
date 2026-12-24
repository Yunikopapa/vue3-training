# Vue 3 基礎研修（2日間）サンプル・演習フォルダ

Vue 3 を初めて使う方向けの研修教材です。講師なしで各自が一人で進める自習形式です。テキストと合わせて使ってください。

## 研修の進め方（自習）

1. テキストの計画表に沿って、各章のサンプル（`src/lessons/`）を動かし、「やってみよう」を解く
2. 演習（`src/exercises/`）の TODO を埋める。15 分調べても解決しなければ `solutions/` フォルダの解答を見る
3. 最後に `REFLECTION.md`（振り返りメモ）を記入し、`node_modules` を除いたこのフォルダを zip にして提出する

## 必要なもの

| ツール | バージョン | 確認コマンド |
| --- | --- | --- |
| Node.js | 22 系以上の LTS（20.19 以上なら可） | `node -v` |
| npm | Node.js に同梱 | `npm -v` |
| VS Code | 最新版 | ― |
| VS Code 拡張機能 | Vue - Official（Vue.volar） | ― |

## はじめかた

1. このフォルダを任意の場所（例：`C:\work\vue3-training`）にコピーする
2. VS Code の「ファイル > フォルダーを開く」でこのフォルダを開く
3. 「ターミナル > 新しいターミナル」（`` Ctrl + ` ``）を開き、次のコマンドを実行する

```bash
npm install    # 依存パッケージのインストール（初回のみ・数分かかります）
npm run dev    # 開発サーバー起動
```

ブラウザで http://localhost:5173 が開き、「Vue 3 基礎研修へようこそ」と表示されれば準備完了です。
停止するときはターミナルで `Ctrl + C` を押します。

## フォルダ構成

```
vue3-training/
├─ index.html              … HTML の入り口
├─ package.json            … 依存パッケージとスクリプト
├─ vite.config.js          … Vite の設定
├─ REFLECTION.md           … 振り返りメモのひな形（最後に記入して提出）
├─ public/data/            … 第8章・演習4で取得する JSON
├─ src/
│  ├─ main.js              … アプリの起動処理
│  ├─ App.vue              … 左メニュー付きの外枠
│  ├─ router.js            … 画面（URL）の一覧
│  ├─ lessons/             … 各章のサンプル（L01〜L10）
│  ├─ exercises/           … 演習（E01〜E04）。TODO を埋める
│  ├─ composables/         … 第10章のコンポーザブル
│  └─ final/               … 最終課題（タスク管理アプリ）
└─ solutions/              … 演習と最終課題の解答（画面には表示されない）
   ├─ exercises/
   └─ final/
```

## 解答の使い方

- 読む：VS Code で `solutions/exercises/E01ShoppingList.vue` などを開く
- 比べる：エクスプローラーで自分のファイルを右クリック →「比較対象の選択」、解答ファイルを右クリック →「選択項目と比較」
- 追いつく：自分のファイルを `E01ShoppingList_mine.vue` などに名前を変えて残し、解答ファイルを `src/exercises/` にコピーする
  - 演習3 は `E03ProductCards.vue` と `components/ProductCard.vue` の 2 ファイルをコピー
  - 最終課題は `solutions/final/` の中身（`components/` を含む）をまとめて `src/final/` にコピー

## スケジュール

| 日 | 午前 | 午後 |
| --- | --- | --- |
| Day 1（12/29） | 環境構築、第1〜3章 | 第4〜6章、演習1・2 |
| Day 2（12/30） | 第7〜8章、演習3 | 第9〜10章、最終課題、セルフレビュー・提出 |

## よくあるトラブル

- `npm` が見つからない → Node.js をインストール後、VS Code を再起動する
- ポート 5173 が使用中 → 別のターミナルで起動したままの `npm run dev` を `Ctrl + C` で止める（Vite は自動で 5174 などを使うこともあります）
- 画面が真っ白 → ブラウザで F12 を押し、Console の赤いエラーを確認する
- `.vue` ファイルの色分けがされない → 拡張機能「Vue - Official」をインストールする
