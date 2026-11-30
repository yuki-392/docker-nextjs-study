# Docker Learning

## 概要

Dockerの基礎知識の習得を目的とした学習用リポジトリです。

Dockerの必要性や基本的な仕組みから学習を始め、最終的にNext.jsとPostgreSQLを用いたWebアプリケーションの開発環境をDocker Composeで構築しました。

ChatGPTを学習の補助として活用し、技術解説・ハンズオン・理解度確認を通じて、Dockerの仕組みや各設定の意図を理解することを重視しました。

## 学習目的

- Dockerの基本概念や動作原理を理解する
- Dockerfileやcompose.yamlの各設定の意図を説明できるようになる
- Dockerを用いたWebアプリケーションの開発環境を構築する
- Dockerに関する基本的なエラーの原因を特定し、解決できるようになる

## 使用技術

- Docker
- Docker Compose
- Node.js 22
- Next.js 16
- TypeScript
- PostgreSQL 16

## システム構成

```mermaid
flowchart TD
    Browser["ブラウザ localhost:3100"]
    Source["ホスト側のソースコード"]

    subgraph Docker["Docker Compose"]
        Web["Next.js :3000"]
        DB["PostgreSQL :5432"]
        Modules[("node_modules")]
        Cache[(".next")]
        Data[("postgres-data")]

        Web -->|db:5432| DB
        Web --- Modules
        Web --- Cache
        DB --- Data
    end

    Browser -->|ポートマッピング| Web
    Source -->|バインドマウント| Web
```

## 学習内容

| 学習項目 | 習得した内容 |
|---|---|
| Dockerの必要性 | 環境依存の問題、仮想マシンとの違い |
| Dockerの基本概念 | Dockerfile、イメージ、コンテナの関係 |
| コンテナの操作 | コンテナの生成・起動・停止・削除 |
| Dockerfile | 各命令の役割、ビルドキャッシュ |
| データ管理 | バインドマウント、名前付きボリューム |
| ネットワーク | ポートマッピング、コンテナ間通信 |
| Docker Compose | 複数コンテナの構成管理 |
| 実践的な環境構築 | Next.jsとPostgreSQLの連携 |

## 設計上の工夫

### ビルドキャッシュの活用

ソースコードより先にpackage.jsonとpackage-lock.jsonをコピーし、依存パッケージをインストールすることで、ソースコードのみを変更した際の再ビルドを効率化しています。

### バインドマウントによる開発効率の向上

ホスト側のソースコードをコンテナ内にマウントすることで、イメージを再ビルドせずに変更を反映できるようにしています。

### 依存パッケージの分離

node_modulesを名前付きボリュームで管理し、ホスト側とコンテナ側の依存パッケージを分離しています。これにより、OSの違いによる互換性の問題を回避しています。

### データの永続化

PostgreSQLのデータを名前付きボリュームに保存することで、コンテナを削除・再生成した場合でもデータを保持できるようにしています。

### コンテナ間通信

Docker Composeが自動生成するネットワークを利用し、サービス名でPostgreSQLに接続しています。データベースのポートはホスト側に公開していません。

### 起動順序の制御

healthcheckとdepends_onを組み合わせ、PostgreSQLが接続を受け付けられる状態になってからNext.jsを起動する構成にしています。

## 起動方法

事前にDockerをインストールしてください。

```bash
cp .env.example .env
docker compose up -d --build
```

http://localhost:3100 にアクセスしてください。

### 停止方法

```bash
docker compose down
```

※ `docker compose down -v` を実行すると、データベースのデータも削除されます。

## トラブルシューティング

学習中に以下の問題に遭遇し、原因の特定と解決に取り組みました。

| 問題 | 原因・解決方法 |
|---|---|
| コンテナの起動失敗 | ホスト側のポート競合を確認し、ポート番号を変更 |
| コンテナ間通信の失敗 | 所属するDockerネットワークを確認 |
| ブラウザからの接続失敗 | ホスト側とコンテナ側のポート番号の違いを確認 |
| Next.jsのコンパイルエラー | Cache Componentsとforce-dynamicの設定競合を修正 |

## 今後の学習予定

- マルチステージビルド
- 開発環境と本番環境の分離
- Dockerのセキュリティ
- CI/CDとの連携

## 参考資料

- [Docker学習に使用したQiita記事](https://qiita.com/yuya_sega/items/0fb78b064a6d64fe0979)
- [Docker公式ドキュメント](https://docs.docker.com/)
- ChatGPTによる技術解説・実践課題・理解度確認

## 注意事項

本リポジトリはDockerの学習を目的としており、データベースの認証情報は学習用のダミー値を使用しています。本番環境での運用を想定した構成ではありません。