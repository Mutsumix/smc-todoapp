# TODO App

Next.js + SQLite (Cloudflare D1) で構築されたシンプルなTODOアプリケーション。

## 機能

- タスクの追加
- タスクの完了/未完了の切り替え
- タスクの編集（ダブルクリック）
- タスクの削除
- レスポンシブデザイン

## 技術スタック

- **フロントエンド**: Next.js 16, React 19, Tailwind CSS 4
- **バックエンド**: Next.js Server Actions
- **データベース**: SQLite (ローカル) / Cloudflare D1 (本番)
- **ORM**: Drizzle ORM
- **ホスティング**: Cloudflare Pages

## ローカル開発

```bash
# 依存関係のインストール
npm install

# データベースのセットアップ
npm run db:push

# 開発サーバーの起動
npm run dev
```

http://localhost:3000 でアプリにアクセスできます。

## Cloudflareへのデプロイ

### 1. Cloudflare D1 データベースの作成

```bash
# Cloudflare にログイン
npx wrangler login

# D1 データベースを作成
npx wrangler d1 create smc-todoapp-db
```

コマンドの出力から `database_id` をコピーし、`wrangler.toml` の `database_id` を更新してください。

### 2. データベースのマイグレーション

```bash
# ローカル D1 にマイグレーション実行
npx wrangler d1 execute smc-todoapp-db --local --file=migrations/0001_init.sql

# 本番 D1 にマイグレーション実行
npx wrangler d1 execute smc-todoapp-db --remote --file=migrations/0001_init.sql
```

### 3. デプロイ

```bash
npm run deploy
```

## スクリプト

| コマンド | 説明 |
|---------|------|
| `npm run dev` | 開発サーバーを起動 |
| `npm run build` | 本番用ビルド |
| `npm run start` | 本番サーバーを起動 |
| `npm run lint` | ESLint を実行 |
| `npm run db:push` | ローカルDBにスキーマをプッシュ |
| `npm run preview` | Cloudflare ローカルプレビュー |
| `npm run deploy` | Cloudflare にデプロイ |

## ライセンス

MIT
