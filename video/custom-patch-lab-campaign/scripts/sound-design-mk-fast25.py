"""Markhor Patches fast25: daf + claps + unpitched vocal sounds, DOOF hits, SFX and foley, under the ElevenLabs voiceover — NO MUSIC. See fpp_ads_audio.py."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import fpp_ads_audio as fa  # noqa: E402

fa.build("mk-fast25", sys.argv[1], os.path.join(fa.ROOT, 'src/markhor/drops/fast25.json'))
