#!/bin/sh
set -eu

# Build a committed dev revision. Local credentials stay outside the output.
if [ "$(git branch --show-current)" != dev ] || [ -n "$(git status --porcelain)" ]; then
  echo '请在干净的 dev 分支上发布。' >&2
  exit 1
fi
git fetch --prune origin
source_sha=$(git rev-parse HEAD)
if [ "$source_sha" != "$(git rev-parse origin/dev)" ]; then
  echo '本地 dev 与 origin/dev 不一致，请先同步。' >&2
  exit 1
fi

corepack pnpm test
corepack pnpm build
touch dist/.nojekyll

# A separate index keeps the source tree and the user's staging area untouched.
tmp=$(mktemp -d)
trap 'rm -f "$tmp/index" "$tmp/index.lock"; rmdir "$tmp"' EXIT
export GIT_INDEX_FILE="$tmp/index"
git_dir=$(git rev-parse --absolute-git-dir)
git -C dist --git-dir="$git_dir" --work-tree="$PWD/dist" add --force --all -- .
tree=$(git write-tree)
git cat-file -e "$tree:index.html"
git cat-file -e "$tree:.nojekyll"

# Use only the previous static release as parent. Never force-push.
set --
if git show-ref --verify --quiet refs/remotes/origin/gh-pages; then
  previous=$(git rev-parse origin/gh-pages)
  if [ "$tree" = "$(git rev-parse "$previous^{tree}")" ]; then
    echo '发布内容没有变化。'
    exit 0
  fi
  set -- -p "$previous"
fi
release=$(git commit-tree "$tree" "$@" -m "Publish site from dev $source_sha")
git push origin "$release:refs/heads/gh-pages"
