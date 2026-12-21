# 関数一覧（97 関数）

関数名はどの言語でも英語です。大文字・小文字は区別しません。「由来」の **元** は元の Power Tables にある関数、**拡張** は Enhanced で追加した関数です。

引数の `[ ]` は省略できる引数、`…` は繰り返せる引数です。数式バーで関数名を入力すると、候補と説明が表示されます。`(` の後ろでは、いま入力している引数が太字で表示されます。


## 数学・三角

| 関数 | 書式 | 説明 | 由来 |
| --- | --- | --- | --- |
| `SUM` | `SUM(number1, [number2], …)` | 数値の合計を返します。 | 元 |
| `PRODUCT` | `PRODUCT(number1, [number2], …)` | 数値の積を返します。 | 元 |
| `SUMPRODUCT` | `SUMPRODUCT(range1, [range2], …)` | 対応する要素の積の合計を返します。 | 元 |
| `ABS` | `ABS(number)` | 絶対値を返します。 | 元 |
| `SQRT` | `SQRT(number)` | 平方根を返します。 | 元 |
| `POWER` | `POWER(number, power)` | べき乗を返します。 | 元 |
| `MOD` | `MOD(number, divisor)` | 割り算の余りを返します。 | 元 |
| `INT` | `INT(number)` | 小数点以下を切り捨てて整数にします。 | 元 |
| `ROUND` | `ROUND(number, digits)` | 指定した桁数に四捨五入します。 | 元 |
| `ROUNDUP` | `ROUNDUP(number, digits)` | 指定した桁数に切り上げます。 | 元 |
| `ROUNDDOWN` | `ROUNDDOWN(number, digits)` | 指定した桁数に切り捨てます。 | 元 |
| `CEILING` | `CEILING(number, [significance])` | 指定した倍数に切り上げます。 | 拡張 |
| `FLOOR` | `FLOOR(number, [significance])` | 指定した倍数に切り捨てます。 | 拡張 |
| `SIGN` | `SIGN(number)` | 数値の符号（1・0・-1）を返します。 | 拡張 |
| `EXP` | `EXP(number)` | e のべき乗を返します。 | 拡張 |
| `LN` | `LN(number)` | 自然対数を返します。 | 拡張 |
| `LOG` | `LOG(number, [base])` | 対数を返します（既定は底 10）。 | 拡張 |
| `LOG10` | `LOG10(number)` | 常用対数（底 10）を返します。 | 拡張 |
| `PI` | `PI()` | 円周率 π を返します。 | 拡張 |
| `SIN` | `SIN(angle)` | 角度（ラジアン）の正弦（サイン）を返します。 | 拡張 |
| `COS` | `COS(angle)` | 角度（ラジアン）の余弦（コサイン）を返します。 | 拡張 |
| `TAN` | `TAN(angle)` | 角度（ラジアン）の正接（タンジェント）を返します。 | 拡張 |
| `ASIN` | `ASIN(number)` | 逆正弦（アークサイン）をラジアンで返します。 | 拡張 |
| `ACOS` | `ACOS(number)` | 逆余弦（アークコサイン）をラジアンで返します。 | 拡張 |
| `ATAN` | `ATAN(number)` | 逆正接（アークタンジェント）をラジアンで返します。 | 拡張 |
| `ATAN2` | `ATAN2(x, y)` | 点 (x, y) の X 軸からの角度をラジアンで返します。 | 拡張 |
| `RADIANS` | `RADIANS(angle)` | 度をラジアンに変換します。 | 拡張 |
| `DEGREES` | `DEGREES(angle)` | ラジアンを度に変換します。 | 拡張 |

## 統計

| 関数 | 書式 | 説明 | 由来 |
| --- | --- | --- | --- |
| `AVERAGE` | `AVERAGE(number1, [number2], …)` | 数値の平均を返します。 | 元 |
| `AVG` | `AVG(number1, [number2], …)` | AVERAGE と同じです。 | 元 |
| `MEDIAN` | `MEDIAN(number1, [number2], …)` | 中央値を返します。 | 元 |
| `MIN` | `MIN(number1, [number2], …)` | 最小値を返します。 | 元 |
| `MAX` | `MAX(number1, [number2], …)` | 最大値を返します。 | 元 |
| `MAXIFS` | `MAXIFS(max_range, range1, criteria1, …)` | 条件に一致するセルの最大値を返します。 | 拡張 |
| `MINIFS` | `MINIFS(min_range, range1, criteria1, …)` | 条件に一致するセルの最小値を返します。 | 拡張 |
| `LARGE` | `LARGE(range, k)` | k 番目に大きい値を返します。 | 拡張 |
| `SMALL` | `SMALL(range, k)` | k 番目に小さい値を返します。 | 拡張 |
| `RANK` | `RANK(number, range, [ascending])` | 数値の順位を返します。 | 拡張 |
| `STDEV` | `STDEV(number1, [number2], …)` | 標本標準偏差を返します。 | 元 |
| `STDEVP` | `STDEVP(number1, [number2], …)` | 母集団の標準偏差を返します。 | 拡張 |
| `VAR` | `VAR(number1, [number2], …)` | 標本分散を返します。 | 拡張 |
| `VARP` | `VARP(number1, [number2], …)` | 母集団の分散を返します。 | 拡張 |
| `COUNT` | `COUNT(value1, [value2], …)` | 数値の個数を数えます。 | 元 |
| `COUNTA` | `COUNTA(value1, [value2], …)` | 空白でないセルの個数を数えます。 | 元 |
| `COUNTBLANK` | `COUNTBLANK(range)` | 空白セルの個数を数えます。 | 元 |
| `COUNTIF` | `COUNTIF(range, criteria)` | 条件に一致するセルの個数を数えます。 | 元 |
| `COUNTIFS` | `COUNTIFS(range1, criteria1, …)` | すべての条件に一致するセルの個数を数えます。 | 元 |
| `SUMIF` | `SUMIF(range, criteria, [sum_range])` | 条件に一致するセルの合計を返します。 | 元 |
| `SUMIFS` | `SUMIFS(sum_range, range1, criteria1, …)` | すべての条件に一致するセルの合計を返します。 | 元 |
| `AVERAGEIF` | `AVERAGEIF(range, criteria, [average_range])` | 条件に一致するセルの平均を返します。 | 元 |
| `AVERAGEIFS` | `AVERAGEIFS(average_range, range1, criteria1, …)` | すべての条件に一致するセルの平均を返します。 | 元 |
| `SUBTOTAL` | `SUBTOTAL(function_num, range)` | フィルターで非表示の行を除いて集計します。 | 元 |

## 論理

| 関数 | 書式 | 説明 | 由来 |
| --- | --- | --- | --- |
| `IF` | `IF(condition, value_if_true, [value_if_false])` | 条件が真なら 1 つ目、偽なら 2 つ目の値を返します。 | 元 |
| `IFS` | `IFS(condition1, value1, [condition2, value2], …)` | 最初に真になった条件に対応する値を返します。 | 元 |
| `IFERROR` | `IFERROR(value, value_if_error)` | 値がエラーのとき代わりの値を返します。 | 元 |
| `SWITCH` | `SWITCH(expression, value1, result1, …, [default])` | 式の値に一致する結果を返します。 | 元 |
| `AND` | `AND(logical1, [logical2], …)` | すべての引数が真のとき TRUE を返します。 | 元 |
| `OR` | `OR(logical1, [logical2], …)` | いずれかの引数が真なら TRUE を返します。 | 元 |
| `NOT` | `NOT(logical)` | TRUE と FALSE を反転します。 | 元 |
| `TRUE` | `TRUE()` | 論理値 TRUE を返します。 | 拡張 |
| `FALSE` | `FALSE()` | 論理値 FALSE を返します。 | 拡張 |

## 検索・参照

| 関数 | 書式 | 説明 | 由来 |
| --- | --- | --- | --- |
| `XLOOKUP` | `XLOOKUP(lookup_value, lookup_range, return_range, [if_not_found])` | 値を検索し、別の範囲の対応する値を返します。 | 元 |
| `VLOOKUP` | `VLOOKUP(lookup_value, range, column_index, [approximate])` | 範囲の先頭列を縦方向に検索し、指定列の値を返します。 | 元 |
| `HLOOKUP` | `HLOOKUP(lookup_value, range, row_index, [approximate])` | 範囲の先頭行を横方向に検索し、指定行の値を返します。 | 拡張 |
| `INDEX` | `INDEX(range, row, [column])` | 範囲内の指定した行・列の値を返します。 | 元 |
| `MATCH` | `MATCH(lookup_value, range, [match_type])` | 範囲内で値が何番目にあるかを返します。 | 元 |

## 文字列

| 関数 | 書式 | 説明 | 由来 |
| --- | --- | --- | --- |
| `LEN` | `LEN(text)` | 文字数を返します。 | 元 |
| `LEFT` | `LEFT(text, [count])` | 文字列の先頭から指定した文字数を返します。 | 元 |
| `RIGHT` | `RIGHT(text, [count])` | 文字列の末尾から指定した文字数を返します。 | 元 |
| `MID` | `MID(text, start, count)` | 文字列の途中から指定した文字数を返します。 | 元 |
| `TRIM` | `TRIM(text)` | 余分な空白を取り除きます。 | 元 |
| `UPPER` | `UPPER(text)` | 文字列を大文字にします。 | 元 |
| `LOWER` | `LOWER(text)` | 文字列を小文字にします。 | 元 |
| `PROPER` | `PROPER(text)` | 各単語の先頭を大文字にします。 | 拡張 |
| `CONCAT` | `CONCAT(text1, [text2], …)` | 文字列を連結します。 | 元 |
| `TEXTJOIN` | `TEXTJOIN(delimiter, ignore_empty, text1, …)` | 区切り文字を挟んで文字列を連結します。 | 拡張 |
| `SUBSTITUTE` | `SUBSTITUTE(text, old_text, new_text, [instance])` | 文字列を置換します。 | 拡張 |
| `FIND` | `FIND(find_text, within_text, [start])` | 文字列の位置を返します（大文字と小文字を区別）。 | 拡張 |
| `SEARCH` | `SEARCH(find_text, within_text, [start])` | 文字列の位置を返します（大文字と小文字を区別しない）。 | 拡張 |
| `REPT` | `REPT(text, times)` | 文字列を指定回数繰り返します。 | 拡張 |
| `VALUE` | `VALUE(text)` | 文字列を数値に変換します。 | 拡張 |

## 日付・時刻

| 関数 | 書式 | 説明 | 由来 |
| --- | --- | --- | --- |
| `TODAY` | `TODAY()` | 今日の日付を返します（再計算時に更新）。 | 拡張 |
| `NOW` | `NOW()` | 現在の日時を返します（再計算時に更新）。 | 拡張 |
| `DATE` | `DATE(year, month, day)` | 年・月・日から日付を作ります。 | 拡張 |
| `YEAR` | `YEAR(date)` | 日付の年を返します。 | 元 |
| `MONTH` | `MONTH(date)` | 日付の月（1〜12）を返します。 | 元 |
| `DAY` | `DAY(date)` | 日付の日（1〜31）を返します。 | 元 |
| `HOUR` | `HOUR(time)` | 時刻の時（0〜23）を返します。 | 拡張 |
| `MINUTE` | `MINUTE(time)` | 時刻の分（0〜59）を返します。 | 拡張 |
| `SECOND` | `SECOND(time)` | 時刻の秒（0〜59）を返します。 | 拡張 |
| `WEEKDAY` | `WEEKDAY(date, [type])` | 曜日を数値で返します（1 = 日曜日）。 | 拡張 |
| `DAYS` | `DAYS(end_date, start_date)` | 2 つの日付の間の日数を返します。 | 拡張 |
| `EDATE` | `EDATE(start_date, months)` | 指定した月数だけ前後の日付を返します。 | 拡張 |
| `EOMONTH` | `EOMONTH(start_date, months)` | 指定した月数だけ前後の月の末日を返します。 | 拡張 |
| `NETWORKDAYS` | `NETWORKDAYS(start_date, end_date, [holidays])` | 2 つの日付の間の稼働日数（月〜金）を返します。 | 拡張 |
| `WORKDAY` | `WORKDAY(start_date, days, [holidays])` | 指定した稼働日数だけ後（前）の日付を返します。 | 拡張 |

## その他

| 関数 | 書式 | 説明 | 由来 |
| --- | --- | --- | --- |
| `SPARKLINE` | `SPARKLINE(range)` | 文字で描く小さな棒グラフを返します。 | 元 |

## 演算子

| 演算子 | 意味 | 優先順位 |
| --- | --- | --- |
| `( )` | かっこ | 1 |
| `-`（単項） | 負号 | 2 |
| `%` | パーセント（後置） | 3 |
| `^` | べき乗 | 4 |
| `*` `/` | 乗算・除算 | 5 |
| `+` `-` | 加算・減算（日付 ± 日数、日付 − 日付にも対応） | 6 |
| `&` | 文字列の連結 | 7 |
| `=` `<>` `<` `>` `<=` `>=` | 比較 | 8 |

## エラー値

| 表示 | 意味 |
| --- | --- |
| `#VALUE!` | 引数の種類が正しくありません（文字列を計算に使った、など） |
| `#NAME?` | 関数名、または名前が見つかりません |
| `#REF!` | 参照先が削除されたか、表・ノートが見つかりません |
| `#N/A` | 検索で値が見つかりません |
| `#DIV/0!` | 0 で割りました |
| `#NUM!` | 数値として計算できません（負数の平方根など） |
| `#CIRC!` | 循環参照です（セルが自分自身を参照しています） |

数式は組み込みの構文解析器で評価します。`eval` や `Function` は使用していません。
