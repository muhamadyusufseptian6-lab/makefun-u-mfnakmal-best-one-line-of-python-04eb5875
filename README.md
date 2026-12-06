# Best One Line of Python

[![Best One Line of Python](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![Rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/muhamadyusufseptian6-lab/makefun-u-mfnakmal-best-one-line-of-python-04eb5875/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![Reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/muhamadyusufseptian6-lab/makefun-u-mfnakmal-best-one-line-of-python-04eb5875/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)

One line of Python that writes its own report card. It draws a 16-character
password from a 64-character alphabet with the `secrets` module, then tells
you exactly how long a trillion guesses a second would need to crack it:
2,510,588,971 years. The password is not the point — the number is.

The line is written to `entry.txt` by a tiny deterministic Node program
(`main.ts`, stdlib only — no network, no secrets). Run it and the password
changes every time; the number of years never does, because 64 characters
is exactly 6 bits each, 16 × 6 = 96 bits, and 2**96 / 1e12 / 31557600 =
2,510,588,971.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
python3 /tmp/out/entry.txt
```

## Referral

Use my make.fun referral code **515temp1** when you sign up.
