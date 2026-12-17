# igxTooltip の表示位置を制御する

IgxTooltip の表示位置を制御するサンプルです。
ツールチップの縦横の表示方向と開始位置を指定すると、ツールチップを対象要素の右上などに表示できます。

詳しい解説は、KB 記事「[igxTooltip の表示位置を制御する](https://kb.jp.infragistics.com/?p=6274)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `horizontalDirection`、`horizontalStartPoint`、`verticalDirection`、`verticalStartPoint` を指定した位置の設定です。
- [src/app/home/home.html](src/app/home/home.html): `igxTooltipTarget` を付けた要素の `positionSettings` に、その設定を渡しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
