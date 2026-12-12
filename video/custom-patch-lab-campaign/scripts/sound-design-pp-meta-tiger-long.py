"""Panther Patch meta-tiger-long: ElevenLabs voiceover over an energetic daf bed, claps, unpitched vocal sounds, SFX and foley — NO MUSIC."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import fpp_ads_audio as fa  # noqa: E402

fa.build("pp-meta-tiger-long", sys.argv[1], os.path.join(fa.ROOT, 'src/pantherpatch/meta-tiger-long.json'))
