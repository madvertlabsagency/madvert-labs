"""Patch set horse-short: ElevenLabs voiceover over daf, claps, unpitched vocal sounds, SFX and foley — NO MUSIC. See fpp_ads_audio.py."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import fpp_ads_audio as fa  # noqa: E402

fa.build("sets3-horse-short", sys.argv[1], os.path.join(fa.ROOT, 'src/sets3/horse-short.json'))
