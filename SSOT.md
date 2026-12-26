# causalium の正本案内

[概要](README.md) ｜ [作業規則](AGENTS.md) ｜ [現在の正本](SSOT.md) ｜ [経緯](LOG.md)

## 目的と範囲

CAUSALIUM — An Atlas of Causality（日英公開サイト）

## 作業先と判断基準

CAUSALIUM の公開サイト。英語の入口は docs/index.html、日本語版は docs/ja、共有素材は docs/assets。両言語のリンクと表示を確認する。

[docs/index.html](docs/index.html) ｜ [docs/ja/index.html](docs/ja/index.html)

## 2026-12-26 の確認範囲

導入前の確認点は `1db6111`（追跡 27 ファイル）。 現行の内容は対象ファイルと作業規則で照合する。未記録の判断や計画は未確認として扱う。

## 公開ファイルの対応

`c5ba3fd` では日英のHTMLが各言語の原稿と読み込み先を指定する。[共有CSS](docs/assets/css/style.css) は表示、[JavaScript](docs/assets/js/site.js) は操作を担う。画像は [images](docs/assets/images)、ロゴは [brand](docs/assets/brand) で管理する。10枚のスライドを変更するときは両言語の順序と最初の画像を照合する。

[404ページ](docs/404.html) と CNAME は配信に関係する。公開前にリンクと表示を確認し、実際の配信版は別途照合する。

確認事項　docs をドメイン直下としたローカル照合では、404ページのCSSと日英トップへの3参照に /causalium/ が付いていて対象を解決できない。実際の配信先で転送の有無を確認し、変更する場合は3参照を再検査する。
