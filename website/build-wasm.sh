#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BLOOD_SRC="${1:?Passe o caminho do checkout do repositório anomalyco/blood}"
STAGE="$ROOT/.blood/apolo-site"
OUT="$ROOT/target/apolo-site"
mkdir -p "$STAGE/pkg/preview" "$OUT"
if [ -e "$ROOT/website/index.html" ]; then
  echo "Não mantenha index.html no código-fonte: a entrada web é gerada no build." >&2
  exit 1
fi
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
# Copy only runtime modules present in the pinned official Blood revision.
WEB_JS="$BLOOD_SRC/pkg/ui/web/js"
for module in abi.js trap.js host.js window.js render.js editor.js; do
  if [ ! -s "$WEB_JS/$module" ]; then
    echo "Missing required official Blood web module: $WEB_JS/$module" >&2
    exit 1
  fi
  install -m 0644 "$WEB_JS/$module" "$OUT/$module"
done
cp "$BLOOD_SRC/pkg/ui/linux/shaders.wgsl.inc" "$OUT/ui.wgsl"
# Browser bootstrap is generated into the build output, never stored as source.
cat > "$OUT/index.html" <<'EOF'
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#080b12">
<title>Apolo Blood — Virtualização modular</title>
</head>
<body>
<main id="surface" data-height="900" role="application" aria-label="Apolo Blood">
<canvas id="back" aria-hidden="true"></canvas>
<canvas id="labels" aria-hidden="true"></canvas>
<div id="access"></div>
</main>
<script type="module" src="host.js"></script>
</body>
</html>
EOF
if find "$ROOT/website" -type f -name '*.css' | grep -q .; then
  echo "CSS file detected in website/: project visuals must be implemented in Blood." >&2
  exit 1
fi
echo "Blood UI build completed: $OUT"
