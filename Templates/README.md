# ThemeGen の CSS 同期

`ThemeGen.html` と `ThemeGen_Beta.html` は、サイト本体の `../global.css` を
`theme-core.js` に埋め込んだスナップショットからテーマ CSS を生成します。
ブラウザーで ThemeGen を使う際に Python は必要ありません。

サイト本体の `global.css` を変更した後は、リポジトリのルートから次を実行して
スナップショットを同期してください。Python 3 の標準ライブラリだけを使用します。

```powershell
python Templates/sync-theme-css.py
```

同期状態の確認だけを行う場合は `--check` を付けます。不一致の場合は終了コード
1、ファイルや形式のエラーの場合は終了コード 2 を返します。

```powershell
python Templates/sync-theme-css.py --check
```

スクリプトは `global.css` を読み取り、`theme-core.js` の `baseCSS` 文字列だけを
更新します。同期後は ThemeGen のプレビューと、生成した CSS をサイトに適用した
表示を確認してください。

# TemplateHost のページ追加

`TemplateHost.html` のナビゲーションに `href="#ページ名"` と `data-page="ページ名"` を持つリンクを追加し、`Template_router.js` の `routes` に同じページ名を登録してください。`content_ページ名.js` は `title` と `html` を持つオブジェクトを `export default` します。ページは移動時に読み込まれ、表示済みの DOM は再利用されます。

サイト本体の最新ルーターと同様に、`html` 内の `<script>` は自動実行されません。動作を追加する場合は、`TemplateHost.html` から読み込む別の JavaScript に実装してください。
