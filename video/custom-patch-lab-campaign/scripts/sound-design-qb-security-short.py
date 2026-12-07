"""Quality Badges security-short: ElevenLabs voiceover (+ "Quality Badges." line) over daf, claps, unpitched vocal sounds, SFX and foley — NO MUSIC."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import fpp_ads_audio as fa  # noqa: E402

fa.build("qb-security-short", sys.argv[1], os.path.join(fa.ROOT, 'src/qualitybadges/security-short.json'))
