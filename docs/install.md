# インストール手順

Power Tables Enhanced は、Obsidian のコミュニティプラグインとして動作します。必要な Obsidian のバージョンは **1.7.2 以降** です。デスクトップ版（Windows・macOS・Linux）とモバイル版（iOS・Android）の両方で使えます。

## 方法 1: リリースファイルを手動で配置する

1. GitHub の [Releases](https://github.com/cozy51/obsidian-power-tables-enhanced/releases) を開き、最新版から次の 3 つのファイルをダウンロードします。
   - `main.js`
   - `manifest.json`
   - `styles.css`
2. Vault のフォルダで `.obsidian/plugins/` を開きます。
   - `.obsidian` は隠しフォルダです。
   - Windows のエクスプローラーでは「表示」→「隠しファイル」をオンにします。
   - macOS の Finder では Cmd+Shift+. を押します。
3. `plugins` の中に `power-tables-enhanced` というフォルダを作り、手順 1 の 3 ファイルを入れます。

   ```
   <Vault>/.obsidian/plugins/power-tables-enhanced/
   ├── main.js
   ├── manifest.json
   └── styles.css
   ```

4. Obsidian で「設定」→「コミュニティプラグイン」を開き、「制限モード」をオフにします。
5. 「インストール済みプラグイン」の再読み込みボタンを押し、**Power Tables Enhanced** をオンにします。

## 方法 2: BRAT を使う

[BRAT](https://github.com/TfTHacker/obsidian42-brat) をインストール済みの場合は、次の手順で入れられます。

1. 「BRAT: Add a beta plugin for testing」を実行します。
2. `cozy51/obsidian-power-tables-enhanced` を入力します。

BRAT は更新も自動で行います。

## 方法 3: ソースからビルドする

Node.js 18 以降が必要です。

```bash
git clone https://github.com/cozy51/obsidian-power-tables-enhanced.git
```

```bash
cd obsidian-power-tables-enhanced
```

```bash
npm install
```

```bash
npm run build
```

生成された `main.js` と、`manifest.json`、`styles.css` を方法 1 の手順 3 のフォルダにコピーします。

## 元の Power Tables を使っている場合

- プラグイン ID が異なる（元: `powertables`、Enhanced: `power-tables-enhanced`）ため、両方を同時にインストールできます。
- ただし **両方を有効にすると、同じ表を 2 つのプラグインが書き換えます**。どちらか一方だけを有効にしてください。両方が有効なときは、起動時に通知が表示されます。
- 保存形式は同じです。元の Power Tables で作った表は、Enhanced でそのまま使えます。
- 設定は引き継がれません。色のパレットなどは、Enhanced の設定画面で設定し直してください。

## 言語の設定

「設定」→「Power Tables Enhanced」→「拡張機能」タブ →「言語」で、次の 3 つから選べます。

- **Obsidian の設定に合わせる**（既定）
- **日本語**
- **English**

変更後は、Obsidian を再読み込みするか、プラグインを一度オフにしてからオンにしてください。言語の設定は端末ごとに保存されます。

## アンインストール

「コミュニティプラグイン」でオフにして削除します。

- ノートの表はそのまま残ります。
- 色はセル内の span の style として、数式セルは計算済みの値として残ります。
- プラグインが書き込んだ span を取り除く必要はありません。

## 困ったときは

| 症状 | 対処 |
| --- | --- |
| 表に色が付かない | ライブプレビューまたは閲覧モードで表示しているか確認してください。ソースモードでは span がそのまま見えます。 |
| 数式が更新されない | コマンド「再計算（TODAY・NOW・他ノート参照）」を実行してください。 |
| 別ノートの表を参照すると `#REF!` になる | ノート名と表の名前を確認してください。初回は読み込みのため一瞬 `#REF!` になり、すぐに更新されます。 |
| 文字化けする CSV | Enhanced は UTF-8（BOM の有無を問わない）と Shift_JIS を自動判定します。それ以外の文字コードは、UTF-8 で保存し直してください。 |
