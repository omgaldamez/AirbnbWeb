# Archivos por mover

La herramienta remota no puede escribir en `.github/` ni en `.claude/`. Muévelos a mano una sola vez:

```powershell
cd C:\Users\ogald\AirbnbWeb
mkdir .github\workflows, .claude -Force
move docs\setup\deploy.yml .github\workflows\deploy.yml
move docs\setup\claude-settings.json .claude\settings.json
```

Después puedes borrar esta carpeta `docs\setup`.
