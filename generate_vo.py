import asyncio
import json
import os
import edge_tts
from mutagen.mp3 import MP3

VOICE = "es-CO-SalomeNeural"
OUT_DIR = "public/audio/vo"

SEGMENTS = [
    {
        "id": "S01",
        "text": "Caso trece de los treinta casos de seguridad y salud en el trabajo en entornos de tecnología: caída en escaleras al cargar un portátil y un monitor sin sujetarse del pasamanos, en IbaguéTech Solutions.",
        "caption": "Caso #13 (30 casos TI): Caída en escaleras cargando portátil y monitor sin pasamanos — IbaguéTech Solutions S.A.S."
    },
    {
        "id": "S02",
        "text": "Al trasladar su computador portátil y un monitor secundario del segundo piso al laboratorio de pruebas con ambas manos ocupadas, una desarrolladora pisó el borde liso de un escalón sin cinta antideslizante, rodando cuatro escalones con trauma en cadera y espalda.",
        "caption": "Hechos: Con ambas manos ocupadas, pisó un escalón liso sin cinta antideslizante y rodó 4 escalones (trauma en cadera y espalda)."
    },
    {
        "id": "S03",
        "text": "Aplicando los cinco porqués y el diagrama de Ishikawa de la Resolución catorce cero uno de dos mil siete, identificamos causas inmediatas como bajar escaleras sin manos libres ni superficie antideslizante, y causas básicas por falta de protocolo de traslado de equipos.",
        "caption": "Causas raíz (Res. 1401/2007): Ambas manos ocupadas, escalón sin antideslizante y ausencia de protocolo de traslado entre pisos."
    },
    {
        "id": "S04",
        "text": "Bajo la jerarquía de controles, implementamos carritos rodantes con freno y maletines acolchados para liberar las manos, instalamos cinta antideslizante de alto tráfico y pasamanos continuos en escaleras, y activamos la regla obligatoria de una mano siempre libre.",
        "caption": "Controles: Carrito rodante, cinta antideslizante en escalones, pasamanos continuos y regla 'Una mano libre al pasamanos'."
    },
    {
        "id": "S05",
        "text": "Ninguna entrega de pruebas vale una lesión incapacitante. Traslada tus equipos en viajes separados o usa carrito auxiliar, y mantén siempre una mano libre en el pasamanos. Soy Tyler Daniel Santos Martinez, ficha tres cuatro cinco ocho ocho uno seis.",
        "caption": "Ninguna entrega vale una lesión: usa carrito auxiliar y mantén una mano en el pasamanos. Tyler Santos · Ficha 3458816."
    }
]

async def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    os.makedirs("src/data", exist_ok=True)
    manifest = []
    for seg in SEGMENTS:
        out_path = os.path.join(OUT_DIR, f"{seg['id']}.mp3")
        await edge_tts.Communicate(seg["text"], VOICE).save(out_path)
        duration_ms = round(MP3(out_path).info.length * 1000)
        manifest.append({
            "id": seg["id"],
            "file": f"{seg['id']}.mp3",
            "durationMs": duration_ms,
            "caption": seg["caption"]
        })
        print(f"{seg['id']}: {duration_ms} ms")
    with open("src/data/vo-manifest.json", "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)
    total_s = sum(m["durationMs"] for m in manifest) / 1000
    print(f"Duración total de voz: {total_s:.1f} s (>= 60 s con transiciones)")

if __name__ == "__main__":
    asyncio.run(main())
