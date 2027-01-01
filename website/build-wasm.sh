#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BLOOD_SRC="${1:?Passe o caminho do checkout do repositório anomalyco/blood}"
STAGE="$ROOT/.blood/apolo-site"
OUT="$ROOT/target/apolo-site"
mkdir -p "$STAGE/pkg/preview" "$OUT"
for lib in std pkg/verify pkg/abi pkg/color pkg/gpu pkg/motion pkg/ui; do
  mkdir -p "$STAGE/$(dirname "$lib")"
  rsync -a --delete "$BLOOD_SRC/$lib/" "$STAGE/$lib/"
done
cat > "$STAGE/workspace.blood" <<'EOF'
Workspace {
    members: [
        "std", "pkg/verify", "pkg/abi", "pkg/color", "pkg/gpu", "pkg/motion", "pkg/ui",
        "pkg/ui/tokens", "pkg/ui/authority", "pkg/ui/doc", "pkg/ui/handoff",
        "pkg/ui/render_plan", "pkg/ui/web", "pkg/preview"
    ]
}
EOF
cp "$ROOT/website/package.blood" "$STAGE/pkg/preview/package.blood"
cp "$ROOT/website/view.blood" "$STAGE/pkg/preview/view.blood"
cp "$BLOOD_SRC/tools/ui-preview/frame.blood" "$STAGE/pkg/preview/frame.blood"
(
  cd "$STAGE"
  export BLOOD_STD_STORE=0
  blood --db db load .
  blood --db db build preview --cdylib --target wasm32-unknown-unknown -o "$OUT/surface.wasm"
)
cp "$BLOOD_SRC/pkg/ui/web/js/"{abi.js,trap.js,host.js,window.js,render.js,editor.js,viewport.js,touch.js} "$OUT/"
cp "$BLOOD_SRC/pkg/ui/linux/shaders.wgsl.inc" "$OUT/ui.wgsl"
cp "$ROOT/website/index.html" "$OUT/index.html"
if find "$ROOT/website" -type f -name '*.css' | grep -q .; then
  echo "CSS file detected in website/: project visuals must be implemented in Blood." >&2
  exit 1
fi
echo "Blood UI build completed: $OUT"
