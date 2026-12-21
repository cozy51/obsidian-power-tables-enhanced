# Power Tables Enhanced サンプル

このノートを Vault にコピーすると、主な機能を試せます。プラグインがない環境でも、表と値はそのまま読めます。

## 1. 名前付きの表と数式

この表の名前は `parts` です（見出しセルの `data-tbl="id=parts"`）。数量・単価・金額の計算と、単位付きの数値を使っています。

| <span class="ptb" data-tbl="id=parts">品番</span> | 品名 | 長さ | 数量 | 単価 | 金額 |
| --- | --- | --- | --- | --- | --- |
| P-001 | シャフト | 120.0 mm | 4 | 850 | <span class="ptb" data-f="=D2*E2">3400</span> |
| P-002 | ボルト M6 | 20.0 mm | 24 | 12 | <span class="ptb" data-f="=D3*E3">288</span> |
| P-003 | ブラケット | 65.5 mm | 2 | 1200 | <span class="ptb" data-f="=D4*E4">2400</span> |
| P-004 | ナット M6 | 5.0 mm | 24 | 8 | <span class="ptb" data-f="=D5*E5">192</span> |
| 合計 |  |  | <span class="ptb" data-f="=SUM(D2:D5)">54</span> |  | <span class="ptb" data-f="=SUM(F2:F5)">6280</span> |

## 2. 別の表を参照する

上の表 `parts` の値を、名前で参照しています。行が増えても参照は崩れません。

| <span class="ptb" data-tbl="id=summary">項目</span> | 値 |
| --- | --- |
| 部品点数 | <span class="ptb" data-f="=COUNTA(parts!A2:A5)">4</span> |
| 総額 | <span class="ptb" data-f="=parts!F6">6280</span> |
| 最も高い単価 | <span class="ptb" data-f="=MAX(parts!E2:E5)">1200</span> |
| 最長の部品 | <span class="ptb" data-f="=XLOOKUP(MAX(parts!C2:C5),parts!C2:C5,parts!B2:B5)">シャフト</span> |

## 3. 条件付き書式と入力規則

「点数」列には、条件付き書式（80 以上は緑、60 未満は赤）と入力規則（0〜100 の整数）を設定しています。

| <span class="ptb" data-tbl="id=scores">氏名</span> | <span class="ptb" data-rule="ge:80:#E2F5EA:-;lt:60:#FDE8E6:-;val:%7B%22type%22%3A%22int%22%2C%22min%22%3A%220%22%2C%22max%22%3A%22100%22%7D:-:-">点数</span> | 判定 |
| --- | --- | --- |
| 青木 | <span class="ptb" style="background:#E2F5EA">92</span> | <span class="ptb" data-f="=IF(B2>=60,'合格','不合格')">合格</span> |
| 伊藤 | 74 | <span class="ptb" data-f="=IF(B3>=60,'合格','不合格')">合格</span> |
| 上田 | <span class="ptb" style="background:#FDE8E6">55</span> | <span class="ptb" data-f="=IF(B4>=60,'合格','不合格')">不合格</span> |
| 江口 | <span class="ptb" style="background:#E2F5EA">88</span> | <span class="ptb" data-f="=IF(B5>=60,'合格','不合格')">合格</span> |

## 4. 表示形式

| 種類 | 値 |
| --- | --- |
| 指数 | <span class="ptb" data-fmt="e:2">1.23E+05</span> |
| 経過時間 | <span class="ptb" data-fmt="el:h">27:30:00</span> |
| 単位付き | <span class="ptb" data-fmt="n:1:1:minus:MPa">235.0 MPa</span> |
| 角度 | 45° |
| 温度 | 23.5℃ |

## 5. グラフ

表 `parts` の金額を棒グラフで表示します。表の値を変えると、グラフも自動で更新されます。

```pte-chart
type: bar
table: parts
x: B
y: F
title: 部品別の金額
yTitle: 金額
yUnit: 円
skipLast: 1
```

点数の分布を、基準線付きで表示します。

```pte-chart
type: bar
table: scores
x: A
y: B
title: 点数
yMin: 0
yMax: 100
ref: 合格ライン=60:#e15759
legend: none
```
